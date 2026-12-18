export type TokenKind =
  | 'ident'
  | 'int'
  | 'float'
  | 'string'
  | 'char'
  | 'kw'
  | 'op'
  | 'punct'
  | 'eof';

export interface Token {
  kind: TokenKind;
  value: string;
  line: number;
  col: number;
}

export interface Diagnostic {
  level: 'error' | 'warning';
  code: string;
  line: number;
  col: number;
  message: string;
}

const KEYWORDS = new Set([
  'func', 'fn', 'let', 'const', 'if', 'else', 'while', 'for', 'in',
  'return', 'break', 'continue', 'struct', 'enum', 'impl', 'import',
  'true', 'false', 'null', 'pub', 'as',
]);

export function lex(src: string): { tokens: Token[]; diagnostics: Diagnostic[] } {
  const tokens: Token[] = [];
  const diagnostics: Diagnostic[] = [];
  let i = 0;
  let line = 1;
  let col = 1;
  const n = src.length;

  const peek = (offset = 0) => (i + offset < n ? src[i + offset] : '');
  const advance = () => {
    const ch = src[i++];
    if (ch === '\n') {
      line++;
      col = 1;
    } else {
      col++;
    }
    return ch;
  };

  while (i < n) {
    const ch = peek();
    if (ch === ' ' || ch === '\t' || ch === '\r' || ch === '\n') {
      advance();
      continue;
    }

    // Line comment
    if (ch === '/' && peek(1) === '/') {
      while (i < n && peek() !== '\n') advance();
      continue;
    }

    // Block comment
    if (ch === '/' && peek(1) === '*') {
      const sl = line;
      const sc = col;
      advance();
      advance();
      let closed = false;
      while (i < n) {
        if (peek() === '*' && peek(1) === '/') {
          advance();
          advance();
          closed = true;
          break;
        }
        advance();
      }
      if (!closed) {
        diagnostics.push({
          level: 'error',
          code: 'E0001',
          line: sl,
          col: sc,
          message: 'unterminated block comment',
        });
      }
      continue;
    }

    const startLine = line;
    const startCol = col;

    // String literal
    if (ch === '"') {
      advance();
      let val = '';
      let closed = false;
      while (i < n) {
        const c = advance();
        if (c === '"') {
          closed = true;
          break;
        }
        if (c === '\\' && i < n) {
          const esc = advance();
          if (esc === 'n') val += '\n';
          else if (esc === 't') val += '\t';
          else if (esc === 'r') val += '\r';
          else val += esc;
        } else {
          val += c;
        }
      }
      if (!closed) {
        diagnostics.push({
          level: 'error',
          code: 'E0002',
          line: startLine,
          col: startCol,
          message: 'unterminated string literal',
        });
      }
      tokens.push({ kind: 'string', value: val, line: startLine, col: startCol });
      continue;
    }

    // Numbers
    if (/[0-9]/.test(ch)) {
      let raw = '';
      while (i < n && /[0-9_]/.test(peek())) raw += advance();
      if (peek() === '.' && peek(1) !== '.' && /[0-9]/.test(peek(1))) {
        raw += advance();
        while (i < n && /[0-9_]/.test(peek())) raw += advance();
        tokens.push({ kind: 'float', value: raw.replace(/_/g, ''), line: startLine, col: startCol });
      } else {
        tokens.push({ kind: 'int', value: raw.replace(/_/g, ''), line: startLine, col: startCol });
      }
      continue;
    }

    // Identifiers & keywords
    if (/[A-Za-z_]/.test(ch)) {
      let raw = '';
      while (i < n && /[A-Za-z0-9_]/.test(peek())) raw += advance();
      tokens.push({
        kind: KEYWORDS.has(raw) ? 'kw' : 'ident',
        value: raw,
        line: startLine,
        col: startCol,
      });
      continue;
    }

    // Multi-char operators
    const three = src.slice(i, i + 3);
    if (three === ':==') {
      advance(); advance(); advance();
      tokens.push({ kind: 'op', value: ':==', line: startLine, col: startCol });
      continue;
    }

    const two = src.slice(i, i + 2);
    if ([':=', '?:', '==', '!=', '<=', '>=', '&&', '||', '..'].includes(two)) {
      advance(); advance();
      tokens.push({ kind: 'op', value: two, line: startLine, col: startCol });
      continue;
    }

    // Single-char ops & punctuation
    if ('+-*/%<>=!&|?'.includes(ch)) {
      advance();
      tokens.push({ kind: 'op', value: ch, line: startLine, col: startCol });
      continue;
    }

    if ('(){}[],.:;@'.includes(ch)) {
      advance();
      tokens.push({ kind: 'punct', value: ch, line: startLine, col: startCol });
      continue;
    }

    advance();
    diagnostics.push({
      level: 'error',
      code: 'E0003',
      line: startLine,
      col: startCol,
      message: `unexpected character '${ch}'`,
    });
  }

  tokens.push({ kind: 'eof', value: '', line, col });
  return { tokens, diagnostics };
}
