import type { Diagnostic, Token } from './lexer';

export type TypeName = string;

export type Expr =
  | { kind: 'int'; value: number; line: number; col: number }
  | { kind: 'float'; value: number; line: number; col: number }
  | { kind: 'string'; value: string; line: number; col: number }
  | { kind: 'bool'; value: boolean; line: number; col: number }
  | { kind: 'null'; line: number; col: number }
  | { kind: 'ident'; name: string; line: number; col: number }
  | { kind: 'array'; items: Expr[]; line: number; col: number }
  | { kind: 'unary'; op: string; expr: Expr; line: number; col: number }
  | { kind: 'binary'; op: string; left: Expr; right: Expr; line: number; col: number }
  | { kind: 'call'; callee: Expr; args: Expr[]; line: number; col: number }
  | { kind: 'member'; object: Expr; field: string; line: number; col: number }
  | { kind: 'index'; object: Expr; index: Expr; line: number; col: number }
  | { kind: 'structLit'; name: string; fields: { name: string; value: Expr }[]; line: number; col: number }
  | { kind: 'ternary'; cond: Expr; thenExpr: Expr; elseExpr: Expr; line: number; col: number };

export type Stmt =
  | { kind: 'var'; name: string; mutable: boolean; typeAnnot: string | null; init: Expr; line: number; col: number }
  | { kind: 'assign'; target: Expr; value: Expr; line: number; col: number }
  | { kind: 'if'; cond: Expr; thenBlock: Block; elseBlock: Block | null; line: number; col: number }
  | { kind: 'while'; cond: Expr; body: Block; line: number; col: number }
  | { kind: 'for'; varName: string; start: Expr; end: Expr; body: Block; line: number; col: number }
  | { kind: 'return'; value: Expr | null; line: number; col: number }
  | { kind: 'break'; line: number; col: number }
  | { kind: 'continue'; line: number; col: number }
  | { kind: 'expr'; expr: Expr; line: number; col: number };

export interface Block {
  stmts: Stmt[];
  tail: Expr | null;
}

export interface Param {
  name: string;
  type: string;
}

export interface FuncDecl {
  name: string;
  params: Param[];
  retType: string | null;
  body: Block;
  isTest: boolean;
  line: number;
  col: number;
}

export interface StructDecl {
  name: string;
  fields: Param[];
  line: number;
  col: number;
}

export interface ImplDecl {
  target: string;
  methods: FuncDecl[];
}

export interface EnumDecl {
  name: string;
  variants: string[];
  line: number;
  col: number;
}

export interface Program {
  funcs: FuncDecl[];
  structs: StructDecl[];
  impls: ImplDecl[];
  enums: EnumDecl[];
  stmts: Stmt[];
}

export function parse(tokens: Token[]): { program: Program; diagnostics: Diagnostic[] } {
  const diagnostics: Diagnostic[] = [];
  let pos = 0;

  const cur = () => tokens[pos] ?? tokens[tokens.length - 1];
  const peek = (o = 1) => tokens[pos + o] ?? tokens[tokens.length - 1];
  const at = (kind: Token['kind'], value?: string) =>
    cur().kind === kind && (value === undefined || cur().value === value);
  const next = () => tokens[pos++] ?? tokens[tokens.length - 1];
  const match = (kind: Token['kind'], value?: string) => {
    if (at(kind, value)) {
      next();
      return true;
    }
    return false;
  };
  const err = (tok: Token, code: string, message: string) => {
    diagnostics.push({ level: 'error', code, line: tok.line, col: tok.col, message });
  };
  const expect = (kind: Token['kind'], value: string, msg: string) => {
    if (at(kind, value)) return next();
    err(cur(), 'E0101', msg);
    return cur();
  };

  function parseType(): string {
    let prefix = '';
    while (at('op', '?') || at('op', '*')) {
      prefix += next().value;
    }
    if (at('punct', '[')) {
      next();
      const inner = parseType();
      expect('punct', ']', "expected ']' in array type");
      return `${prefix}[${inner}]`;
    }
    if (at('ident') || at('kw')) {
      let name = next().value;
      if (at('punct', '.')) {
        next();
        if (at('ident')) name += '.' + next().value;
      }
      return prefix + name;
    }
    err(cur(), 'E0102', 'expected type name');
    return prefix + 'unknown';
  }

  function parseBlock(): Block {
    expect('punct', '{', "expected '{'");
    const stmts: Stmt[] = [];
    while (!at('punct', '}') && !at('eof')) {
      stmts.push(parseStmt());
    }
    expect('punct', '}', "expected '}'");

    let tail: Expr | null = null;
    if (stmts.length > 0) {
      const last = stmts[stmts.length - 1];
      if (last.kind === 'expr') {
        tail = last.expr;
        stmts.pop();
      }
    }
    return { stmts, tail };
  }

  function parseStmt(): Stmt {
    const t = cur();

    // let a: T = v (or invalid let a := v)
    if (at('kw', 'let') || at('kw', 'const')) {
      const kw = next().value;
      const mutable = kw === 'let';
      const id = at('ident') ? next() : cur();
      if (id.kind !== 'ident') err(t, 'E0103', `expected identifier after '${kw}'`);

      if (at('op', ':=') || at('op', ':==')) {
        const badOp = next().value;
        err(
          t,
          'E0104',
          `invalid declaration '${kw} ${id.value} ${badOp} ...'; use '${kw} ${id.value}: Type = ...' or '${id.value} ${mutable ? ':=' : ':=='} ...'`
        );
        const init = parseExpr();
        return { kind: 'var', name: id.value, mutable, typeAnnot: null, init, line: t.line, col: t.col };
      }

      let typeAnnot: string | null = null;
      if (match('punct', ':')) {
        typeAnnot = parseType();
      } else {
        err(cur(), 'E0105', `expected ': Type' in '${kw}' declaration`);
      }
      expect('op', '=', "expected '=' in declaration");
      const init = parseExpr();
      match('punct', ';');
      return { kind: 'var', name: id.value, mutable, typeAnnot, init, line: t.line, col: t.col };
    }

    // Inferred binding: a := v or a :== v
    if (at('ident') && (peek().value === ':=' || peek().value === ':==')) {
      const id = next();
      const op = next().value;
      const init = parseExpr();
      match('punct', ';');
      return { kind: 'var', name: id.value, mutable: op === ':=', typeAnnot: null, init, line: id.line, col: id.col };
    }

    if (at('kw', 'if')) {
      return parseIfStmt();
    }

    if (at('kw', 'while')) {
      next();
      const cond = parseExpr();
      const body = parseBlock();
      return { kind: 'while', cond, body, line: t.line, col: t.col };
    }

    if (at('kw', 'for')) {
      next();
      const varTok = at('ident') ? next() : cur();
      expect('kw', 'in', "expected 'in' in for loop");
      const hasParen = match('punct', '(');
      const start = parseExpr();
      expect('op', '..', "expected '..' in range");
      const end = parseExpr();
      if (hasParen) expect('punct', ')', "expected ')'");
      const body = parseBlock();
      return { kind: 'for', varName: varTok.value, start, end, body, line: t.line, col: t.col };
    }

    if (at('kw', 'return')) {
      next();
      let value: Expr | null = null;
      if (!at('punct', '}') && !at('punct', ';') && !at('eof')) {
        value = parseExpr();
      }
      match('punct', ';');
      return { kind: 'return', value, line: t.line, col: t.col };
    }

    if (at('kw', 'break')) {
      next();
      match('punct', ';');
      return { kind: 'break', line: t.line, col: t.col };
    }

    if (at('kw', 'continue')) {
      next();
      match('punct', ';');
      return { kind: 'continue', line: t.line, col: t.col };
    }

    const expr = parseExpr();
    if (match('op', '=')) {
      const value = parseExpr();
      match('punct', ';');
      return { kind: 'assign', target: expr, value, line: t.line, col: t.col };
    }
    match('punct', ';');
    return { kind: 'expr', expr, line: t.line, col: t.col };
  }

  function parseInlineIfExprAfterIf(t: Token, cond: Expr): Expr {
    const thenExpr = parseExpr();
    if (match('op', '?:')) {
      const nextCond = parseExpr();
      expect('punct', ':', "expected ':' after condition in inline if expression");
      const elseExpr = parseInlineIfExprAfterIf(t, nextCond);
      return { kind: 'ternary', cond, thenExpr, elseExpr, line: t.line, col: t.col };
    }
    expect('op', '?', "expected '?' for else branch in inline if expression");
    const elseExpr = parseExpr();
    return { kind: 'ternary', cond, thenExpr, elseExpr, line: t.line, col: t.col };
  }

  function parseIfStmt(): Stmt {
    const t = next(); // 'if'
    const cond = parseExpr();

    // Short single-statement form: `if cond : stmt` or inline conditional `if cond : a (?: cond2 : b)* ? c`
    if (match('punct', ':')) {
      const first = parseStmt();
      if (first.kind === 'expr' && (at('op', '?:') || at('op', '?'))) {
        let chain: Expr;
        if (match('op', '?:')) {
          const nextCond = parseExpr();
          expect('punct', ':', "expected ':' after condition in inline if expression");
          const elseExpr = parseInlineIfExprAfterIf(t, nextCond);
          chain = { kind: 'ternary', cond, thenExpr: first.expr, elseExpr, line: t.line, col: t.col };
        } else {
          next(); // '?'
          const elseExpr = parseExpr();
          chain = { kind: 'ternary', cond, thenExpr: first.expr, elseExpr, line: t.line, col: t.col };
        }
        return {
          kind: 'expr',
          expr: chain,
          line: t.line,
          col: t.col,
        };
      }
      return { kind: 'if', cond, thenBlock: { stmts: [first], tail: null }, elseBlock: null, line: t.line, col: t.col };
    }

    const thenBlock = parseBlock();
    let elseBlock: Block | null = null;
    if (match('kw', 'else')) {
      if (at('kw', 'if')) {
        const nested = parseIfStmt();
        elseBlock = { stmts: [nested], tail: null };
      } else {
        elseBlock = parseBlock();
      }
    }
    return { kind: 'if', cond, thenBlock, elseBlock, line: t.line, col: t.col };
  }

  function parseExpr(): Expr {
    if (at('kw', 'if')) {
      const t = next();
      const cond = parseExpr();
      if (match('punct', ':')) {
        return parseInlineIfExprAfterIf(t, cond);
      }
      const thenBlock = parseBlock();
      expect('kw', 'else', "expected 'else' in conditional expression");
      const elseBlock = parseBlock();
      const thenVal = thenBlock.tail ?? { kind: 'null', line: t.line, col: t.col };
      const elseVal = elseBlock.tail ?? { kind: 'null', line: t.line, col: t.col };
      return { kind: 'ternary', cond, thenExpr: thenVal, elseExpr: elseVal, line: t.line, col: t.col };
    }
    return parseOr();
  }

  const bin = (fn: () => Expr, ops: string[]): (() => Expr) => () => {
    let left = fn();
    while (cur().kind === 'op' && ops.includes(cur().value)) {
      const op = next();
      const right = fn();
      left = { kind: 'binary', op: op.value, left, right, line: op.line, col: op.col };
    }
    return left;
  };

  const parseMul = bin(parseUnary, ['*', '/', '%']);
  const parseAdd = bin(parseMul, ['+', '-']);
  const parseCmp = bin(parseAdd, ['<', '<=', '>', '>=']);
  const parseEq = bin(parseCmp, ['==', '!=']);
  const parseAnd = bin(parseEq, ['&&']);
  const parseOr = bin(parseAnd, ['||']);

  function parseUnary(): Expr {
    if (at('op', '-') || at('op', '!')) {
      const op = next();
      return { kind: 'unary', op: op.value, expr: parseUnary(), line: op.line, col: op.col };
    }
    if (at('op', '&')) {
      next();
      return parseUnary();
    }
    return parsePostfix();
  }

  function parsePostfix(): Expr {
    let expr = parsePrimary();
    while (true) {
      if (match('punct', '(')) {
        const args: Expr[] = [];
        while (!at('punct', ')') && !at('eof')) {
          args.push(parseExpr());
          if (!match('punct', ',')) break;
        }
        expect('punct', ')', "expected ')'");
        expr = { kind: 'call', callee: expr, args, line: expr.line, col: expr.col };
        continue;
      }
      if (match('punct', '.')) {
        const field = at('ident') ? next().value : '';
        expr = { kind: 'member', object: expr, field, line: expr.line, col: expr.col };
        continue;
      }
      if (match('punct', '[')) {
        const index = parseExpr();
        expect('punct', ']', "expected ']'");
        expr = { kind: 'index', object: expr, index, line: expr.line, col: expr.col };
        continue;
      }
      break;
    }
    return expr;
  }

  function parsePrimary(): Expr {
    const t = cur();
    if (at('int')) return { kind: 'int', value: Number(next().value), line: t.line, col: t.col };
    if (at('float')) return { kind: 'float', value: Number(next().value), line: t.line, col: t.col };
    if (at('string')) return { kind: 'string', value: next().value, line: t.line, col: t.col };
    if (at('kw', 'true')) { next(); return { kind: 'bool', value: true, line: t.line, col: t.col }; }
    if (at('kw', 'false')) { next(); return { kind: 'bool', value: false, line: t.line, col: t.col }; }
    if (at('kw', 'null')) { next(); return { kind: 'null', line: t.line, col: t.col }; }

    if (match('punct', '[')) {
      const items: Expr[] = [];
      while (!at('punct', ']') && !at('eof')) {
        items.push(parseExpr());
        if (!match('punct', ',')) break;
      }
      expect('punct', ']', "expected ']'");
      return { kind: 'array', items, line: t.line, col: t.col };
    }

    if (match('punct', '(')) {
      const inner = parseExpr();
      expect('punct', ')', "expected ')'");
      return inner;
    }

    if (at('ident')) {
      const id = next();
      // Struct literal: `Name{field: val, ...}` (only if next is '{' and looks like `ident:` or `}`)
      if (at('punct', '{') && (peek().kind === 'ident' && peek(2).value === ':' || peek().value === '}')) {
        next(); // '{'
        const fields: { name: string; value: Expr }[] = [];
        while (!at('punct', '}') && !at('eof')) {
          const fn = at('ident') ? next().value : '';
          expect('punct', ':', "expected ':' in struct literal");
          const val = parseExpr();
          fields.push({ name: fn, value: val });
          if (!match('punct', ',')) break;
        }
        expect('punct', '}', "expected '}'");
        return { kind: 'structLit', name: id.value, fields, line: id.line, col: id.col };
      }
      return { kind: 'ident', name: id.value, line: id.line, col: id.col };
    }

    err(t, 'E0106', `unexpected token '${t.value || t.kind}'`);
    next();
    return { kind: 'null', line: t.line, col: t.col };
  }

  function parseFuncDecl(isTest: boolean): FuncDecl {
    const t = next(); // func / fn
    const nameTok = at('ident') ? next() : cur();
    expect('punct', '(', "expected '(' after function name");
    const params: Param[] = [];
    while (!at('punct', ')') && !at('eof')) {
      const pn = at('ident') ? next().value : '';
      expect('punct', ':', "expected ':' after parameter name");
      const pt = parseType();
      params.push({ name: pn, type: pt });
      if (!match('punct', ',')) break;
    }
    expect('punct', ')', "expected ')'");
    let retType: string | null = null;
    if (!at('punct', '{')) {
      retType = parseType();
    }
    const body = parseBlock();
    return { name: nameTok.value, params, retType, body, isTest, line: t.line, col: t.col };
  }

  const program: Program = { funcs: [], structs: [], impls: [], enums: [], stmts: [] };

  while (!at('eof')) {
    if (at('kw', 'import')) {
      next();
      if (match('punct', '{')) {
        while (!at('punct', '}') && !at('eof')) next();
        match('punct', '}');
      } else {
        while (!at('eof') && cur().line === tokens[pos - 1]?.line) next();
      }
      continue;
    }

    let isTest = false;
    if (match('punct', '@')) {
      if (at('ident', 'test')) {
        next();
        isTest = true;
      }
    }

    if (at('kw', 'pub')) {
      next();
      if (match('punct', '{')) {
        // parse inner decls until '}'
        while (!at('punct', '}') && !at('eof')) {
          if (at('kw', 'func') || at('kw', 'fn')) program.funcs.push(parseFuncDecl(false));
          else if (at('kw', 'struct')) {
            const st = next();
            const name = next().value;
            expect('punct', '{', "expected '{'");
            const fields: Param[] = [];
            while (!at('punct', '}') && !at('eof')) {
              match('kw', 'pub');
              const fn = next().value;
              expect('punct', ':', "expected ':'");
              fields.push({ name: fn, type: parseType() });
              match('punct', ',');
            }
            expect('punct', '}', "expected '}'");
            program.structs.push({ name, fields, line: st.line, col: st.col });
          } else next();
        }
        match('punct', '}');
        continue;
      }
    }

    if (at('kw', 'func') || at('kw', 'fn')) {
      program.funcs.push(parseFuncDecl(isTest));
      continue;
    }

    if (at('kw', 'struct')) {
      const st = next();
      const name = at('ident') ? next().value : '';
      expect('punct', '{', "expected '{'");
      const fields: Param[] = [];
      while (!at('punct', '}') && !at('eof')) {
        match('kw', 'pub');
        const fn = next().value;
        expect('punct', ':', "expected ':'");
        fields.push({ name: fn, type: parseType() });
        match('punct', ',');
      }
      expect('punct', '}', "expected '}'");
      program.structs.push({ name, fields, line: st.line, col: st.col });
      continue;
    }

    if (at('kw', 'enum')) {
      const et = next();
      const name = at('ident') ? next().value : '';
      expect('punct', '{', "expected '{'");
      const variants: string[] = [];
      while (!at('punct', '}') && !at('eof')) {
        if (at('ident')) variants.push(next().value);
        else next();
        match('punct', ',');
      }
      expect('punct', '}', "expected '}'");
      program.enums.push({ name, variants, line: et.line, col: et.col });
      continue;
    }

    if (at('kw', 'impl')) {
      next();
      const target = at('ident') ? next().value : '';
      expect('punct', '{', "expected '{'");
      const methods: FuncDecl[] = [];
      while (!at('punct', '}') && !at('eof')) {
        if (at('kw', 'func') || at('kw', 'fn')) methods.push(parseFuncDecl(false));
        else next();
      }
      expect('punct', '}', "expected '}'");
      program.impls.push({ target, methods });
      continue;
    }

    const prevPos = pos;
    program.stmts.push(parseStmt());
    if (pos === prevPos) next();
  }

  return { program, diagnostics };
}
