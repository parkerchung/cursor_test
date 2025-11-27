import { useCallback, useEffect, useMemo, useState } from 'react';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';
import CalculatorButton from './components/CalculatorButton';
import { useCalculator } from './hooks/useCalculator';
import { speechToTokens } from './utils/speechParser';
import './App.css';

const digitKeys = ['7', '8', '9', '4', '5', '6', '1', '2', '3', '0'];
const operatorSet = new Set(['+', '−', '×', '÷']);

function App() {
  const {
    display,
    inputDigit,
    chooseOperator,
    evaluate,
    clearAll,
    inputDecimal,
    toggleSign,
    applyPercent,
    state
  } = useCalculator();
  const [lastTranscript, setLastTranscript] = useState('');
  const [rawTranscripts, setRawTranscripts] = useState<string[]>([]);
  const { transcript, listening, browserSupportsSpeechRecognition, resetTranscript } =
    useSpeechRecognition();

  const clearVoiceState = useCallback(() => {
    setLastTranscript('');
    setRawTranscripts([]);
    resetTranscript();
  }, [resetTranscript]);

  const handleClearAll = useCallback(() => {
    clearVoiceState();
    clearAll();
  }, [clearAll, clearVoiceState]);

  const processSpeech = useCallback(
    (spoken: string) => {
      const tokens = speechToTokens(spoken);
      tokens.forEach((token) => {
        if (token === 'CLEAR') {
          handleClearAll();
          return;
        }
        if (token === '.') {
          inputDecimal();
          return;
        }
        if (token === '=') {
          evaluate();
          return;
        }
        if (operatorSet.has(token)) {
          chooseOperator(token as '+' | '−' | '×' | '÷');
          return;
        }
        if (/^\d$/.test(token)) {
          inputDigit(token);
        }
      });
    },
    [chooseOperator, evaluate, handleClearAll, inputDecimal, inputDigit]
  );

  const handleVoiceToggle = useCallback(() => {
    if (!browserSupportsSpeechRecognition) {
      return;
    }
    if (listening) {
      SpeechRecognition.stopListening();
      clearVoiceState();
      return;
    }
    clearVoiceState();
    SpeechRecognition.startListening({
      language: 'zh-TW',
      continuous: true,
      interimResults: false
    });
  }, [browserSupportsSpeechRecognition, clearVoiceState, listening]);

  useEffect(() => {
    if (!transcript) {
      return;
    }
    setLastTranscript(transcript);
    setRawTranscripts((prev) => [...prev, transcript]);
    processSpeech(transcript);
    resetTranscript();
  }, [processSpeech, resetTranscript, transcript]);

  const history = useMemo(() => {
    if (!state.previous || !state.operator) {
      return '就緒';
    }
    return `${state.previous} ${state.operator} ${state.waitingForSecond ? '…' : state.current}`;
  }, [state]);

  return (
    <div className="app">
      <header>
        <h1>React Calc Lite</h1>
        <p className="history" aria-live="polite">
          {history}
        </p>
      </header>

      <div className="display" role="status" aria-live="polite">
        {display}
      </div>

      <div className="voice-panel">
        <button
          type="button"
          className="voice-btn"
          disabled={!browserSupportsSpeechRecognition}
          onClick={handleVoiceToggle}
        >
          {listening ? '停止語音' : '語音輸入'}
        </button>
        <p className="voice-status" aria-live="polite">
          {browserSupportsSpeechRecognition
            ? listening
              ? transcript || '請持續說話，完成後說「等於」'
              : lastTranscript || '點擊語音輸入並說出「8 乘 5 等於」'
            : '此瀏覽器不支援語音辨識。'}
        </p>
        <label className="voice-label" htmlFor="voice-raw-output">
          原始語音輸入：
        </label>
        <textarea
          id="voice-raw-output"
          className="voice-raw-output"
          value={rawTranscripts.join('\n')}
          placeholder="語音內容會顯示在此"
          readOnly
        />
      </div>

      <div className="grid">
        <CalculatorButton label="AC" variant="ghost" onPress={handleClearAll} />
        <CalculatorButton label="+/-" variant="ghost" onPress={toggleSign} />
        <CalculatorButton label="%" variant="ghost" onPress={applyPercent} />
        <CalculatorButton label="÷" variant="operator" onPress={() => chooseOperator('÷')} />

        {digitKeys.slice(0, 3).map((digit) => (
          <CalculatorButton key={digit} label={digit} onPress={() => inputDigit(digit)} />
        ))}
        <CalculatorButton label="×" variant="operator" onPress={() => chooseOperator('×')} />

        {digitKeys.slice(3, 6).map((digit) => (
          <CalculatorButton key={digit} label={digit} onPress={() => inputDigit(digit)} />
        ))}
        <CalculatorButton label="−" variant="operator" onPress={() => chooseOperator('−')} />

        {digitKeys.slice(6, 9).map((digit) => (
          <CalculatorButton key={digit} label={digit} onPress={() => inputDigit(digit)} />
        ))}
        <CalculatorButton label="+" variant="operator" onPress={() => chooseOperator('+')} />

        <CalculatorButton
          label="0"
          className="zero"
          onPress={() => inputDigit('0')}
        />
        <CalculatorButton label="." onPress={inputDecimal} />
        <CalculatorButton label="=" variant="operator" onPress={evaluate} />
      </div>
    </div>
  );
}

export default App;

