import { useMemo, useState } from 'react';

type Operator = '+' | '−' | '×' | '÷';

interface CalcState {
  current: string;
  previous: string | null;
  operator: Operator | null;
  waitingForSecond: boolean;
}

const initialState: CalcState = {
  current: '0',
  previous: null,
  operator: null,
  waitingForSecond: false
};

const execute = (a: number, b: number, operator: Operator) => {
  switch (operator) {
    case '+':
      return a + b;
    case '−':
      return a - b;
    case '×':
      return a * b;
    case '÷':
      return b === 0 ? NaN : a / b;
    default:
      return b;
  }
};

export const useCalculator = () => {
  const [state, setState] = useState<CalcState>(initialState);

  const display = useMemo(() => {
    if (!state.previous && !state.operator) {
      return state.current;
    }

    const expression = `${state.previous ?? ''}${state.operator ?? ''}${
      state.waitingForSecond ? '' : state.current
    }`;

    return expression || '0';
  }, [state]);

  const inputDigit = (digit: string) => {
    setState((prev) => {
      if (prev.waitingForSecond) {
        return { ...prev, current: digit, waitingForSecond: false };
      }
      if (prev.current === '0' && digit === '0') {
        return prev;
      }
      const next = prev.current === '0' ? digit : prev.current + digit;
      return { ...prev, current: next };
    });
  };

  const inputDecimal = () => {
    setState((prev) => {
      if (prev.waitingForSecond) {
        return { ...prev, current: '0.', waitingForSecond: false };
      }
      if (prev.current.includes('.')) {
        return prev;
      }
      return { ...prev, current: `${prev.current}.` };
    });
  };

  const chooseOperator = (nextOperator: Operator) => {
    setState((prev) => {
      if (prev.operator && !prev.waitingForSecond) {
        const first = parseFloat(prev.previous ?? '0');
        const second = parseFloat(prev.current);
        const computed = execute(first, second, prev.operator);
        return {
          previous: Number.isFinite(computed) ? String(computed) : '錯誤',
          current: Number.isFinite(computed) ? String(computed) : '錯誤',
          operator: nextOperator,
          waitingForSecond: true
        };
      }

      return {
        previous: prev.current,
        current: prev.current,
        operator: nextOperator,
        waitingForSecond: true
      };
    });
  };

  const evaluate = () => {
    setState((prev) => {
      if (!prev.operator || prev.previous === null) {
        return prev;
      }
      const first = parseFloat(prev.previous);
      const second = parseFloat(prev.current);
      const result = execute(first, second, prev.operator);
      return {
        current: Number.isFinite(result) ? String(result) : '無限',
        previous: null,
        operator: null,
        waitingForSecond: false
      };
    });
  };

  const applyPercent = () => {
    setState((prev) => ({
      ...prev,
      current: String(parseFloat(prev.current) / 100)
    }));
  };

  const toggleSign = () => {
    setState((prev) => ({
      ...prev,
      current: prev.current.startsWith('-')
        ? prev.current.slice(1)
        : `-${prev.current}`
    }));
  };

  const clearAll = () => setState(initialState);

  return {
    state,
    display,
    inputDigit,
    chooseOperator,
    evaluate,
    clearAll,
    inputDecimal,
    toggleSign,
    applyPercent
  };
};

