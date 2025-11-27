const tokenMap: Record<string, string> = {
  zero: '0',
  '0': '0',
  '０': '0',
  零: '0',
  〇: '0',
  one: '1',
  '1': '1',
  '１': '1',
  一: '1',
  two: '2',
  '2': '2',
  '２': '2',
  二: '2',
  兩: '2',
  three: '3',
  '3': '3',
  '３': '3',
  三: '3',
  four: '4',
  '4': '4',
  '４': '4',
  四: '4',
  five: '5',
  '5': '5',
  '５': '5',
  五: '5',
  six: '6',
  '6': '6',
  '６': '6',
  六: '6',
  seven: '7',
  '7': '7',
  '７': '7',
  七: '7',
  eight: '8',
  '8': '8',
  '８': '8',
  八: '8',
  nine: '9',
  '9': '9',
  '９': '9',
  九: '9',
  點: '.',
  dot: '.',
  point: '.',
  decimal: '.',
  '.': '.',
  加: '+',
  '+': '+',
  '＋': '+',
  plus: '+',
  add: '+',
  '+號': '+',
  加上: '+',
  加起來: '+',
  減: '−',
  '-': '−',
  '－': '−',
  minus: '−',
  subtract: '−',
  負: '−',
  減去: '−',
  乘: '×',
  乘以: '×',
  times: '×',
  multiply: '×',
  乘號: '×',
  '*': '×',
  '＊': '×',
  x: '×',
  'x乘': '×',
  成: '×',
  除: '÷',
  除以: '÷',
  divide: '÷',
  over: '÷',
  '/': '÷',
  '／': '÷',
  除上: '÷',
  除去: '÷',
  等於: '=',
  等于: '=',
  equals: '=',
  equal: '=',
  等號: '=',
  clear: 'CLEAR',
  清除: 'CLEAR',
  reset: 'CLEAR'
};

const multiWordReplacements: Array<[RegExp, string]> = [
  [/乘以/g, ' 乘以 '],
  [/除以/g, ' 除以 '],
  [/等於/g, ' 等於 '],
  [/加上/g, ' 加 '],
  [/加起來/g, ' 加 '],
  [/減去/g, ' 減 '],
  [/除上/g, ' 除 '],
  [/除去/g, ' 除 '],
  [/equal to/g, ' equals '],
  [/times by/g, ' times ']
];

const surroundWithSpaces = (input: string) =>
  input
    .replace(/([\+\-\*\/])/g, ' $1 ')
    .replace(/×/g, ' × ')
    .replace(/÷/g, ' ÷ ');

export const speechToTokens = (speech: string) => {
  if (!speech) return [];
  let normalized = speech.trim().toLowerCase();
  multiWordReplacements.forEach(([pattern, replacement]) => {
    normalized = normalized.replace(pattern, replacement);
  });

  normalized = surroundWithSpaces(normalized);

  const rawTokens = normalized.split(/[\s]+/).filter(Boolean);
  const tokens: string[] = [];

  rawTokens.forEach((raw) => {
    const mapped = tokenMap[raw];
    if (mapped) {
      if (/^\d$/.test(mapped)) {
        tokens.push(mapped);
      } else {
        tokens.push(mapped);
      }
    } else if (/^\d+$/.test(raw)) {
      raw.split('').forEach((digit) => tokens.push(digit));
    } else {
      Array.from(raw).forEach((char) => {
        if (tokenMap[char]) {
          tokens.push(tokenMap[char]);
        }
      });
    }
  });

  return tokens;
};

