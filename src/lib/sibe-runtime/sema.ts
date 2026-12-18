import type { Diagnostic } from './lexer';
import type { Block, Expr, FuncDecl, Program, Stmt } from './parser';

interface VarInfo {
  type: string;
  mutable: boolean;
  narrowedNonNull: boolean;
}

const BUILTINS = new Set([
  'println', 'print', 'assert', 'assertEq', 'format',
  'i8', 'i16', 'i32', 'i64', 'isize', 'u8', 'u16', 'u32', 'u64', 'usize', 'f32', 'f64', 'bool', 'string',
]);

const INT_TYPES = new Set(['i8', 'i16', 'i32', 'i64', 'isize', 'u8', 'u16', 'u32', 'u64', 'usize']);
const FLOAT_TYPES = new Set(['f32', 'f64']);

function isOptional(t: string): boolean {
  return t.startsWith('?');
}

function unwrapOpt(t: string): string {
  return isOptional(t) ? t.slice(1) : t;
}

function compatible(expected: string, actual: string): boolean {
  if (expected === 'unknown' || actual === 'unknown') return true;
  if (expected === actual) return true;
  if (isOptional(expected)) {
    if (actual === 'null') return true;
    return compatible(unwrapOpt(expected), actual);
  }
  if (INT_TYPES.has(expected) && INT_TYPES.has(actual)) return true;
  if (FLOAT_TYPES.has(expected) && (FLOAT_TYPES.has(actual) || INT_TYPES.has(actual))) return true;
  if (expected.startsWith('*') && actual === expected.slice(1)) return true;
  if (actual.startsWith('*') && expected === actual.slice(1)) return true;
  return false;
}

export function check(program: Program): Diagnostic[] {
  const diagnostics: Diagnostic[] = [];
  const funcs = new Map<string, FuncDecl>();
  const structs = new Map<string, Map<string, string>>();

  for (const s of program.structs) {
    const m = new Map<string, string>();
    for (const f of s.fields) m.set(f.name, f.type);
    structs.set(s.name, m);
  }
  for (const f of program.funcs) {
    funcs.set(f.name, f);
  }

  const scopes: Map<string, VarInfo>[] = [];
  const push = () => scopes.push(new Map());
  const pop = () => scopes.pop();
  const def = (name: string, info: VarInfo) => scopes[scopes.length - 1].set(name, info);
  const lookup = (name: string): VarInfo | undefined => {
    for (let i = scopes.length - 1; i >= 0; i--) {
      const hit = scopes[i].get(name);
      if (hit) return hit;
    }
    return undefined;
  };

  const err = (line: number, col: number, code: string, message: string) => {
    diagnostics.push({ level: 'error', code, line, col, message });
  };

  function inferExpr(e: Expr): string {
    switch (e.kind) {
      case 'int': return 'i32';
      case 'float': return 'f64';
      case 'string': return 'string';
      case 'bool': return 'bool';
      case 'null': return 'null';
      case 'array': {
        if (e.items.length === 0) return '[unknown]';
        const first = inferExpr(e.items[0]);
        for (let i = 1; i < e.items.length; i++) inferExpr(e.items[i]);
        return `[${first}]`;
      }
      case 'ident': {
        const v = lookup(e.name);
        if (!v) {
          if (BUILTINS.has(e.name) || funcs.has(e.name)) return 'func';
          err(e.line, e.col, 'E0201', `undefined identifier '${e.name}'`);
          return 'unknown';
        }
        return v.narrowedNonNull ? unwrapOpt(v.type) : v.type;
      }
      case 'unary': {
        const inner = inferExpr(e.expr);
        if (e.op === '!') return 'bool';
        return inner;
      }
      case 'binary': {
        const l = inferExpr(e.left);
        const r = inferExpr(e.right);
        if (['==', '!=', '<', '<=', '>', '>=', '&&', '||'].includes(e.op)) return 'bool';
        if (FLOAT_TYPES.has(l) || FLOAT_TYPES.has(r)) return 'f64';
        if (l === 'string' && e.op === '+') return 'string';
        if (l === 'string' || r === 'string') {
          err(e.line, e.col, 'E0202', `invalid operator '${e.op}' for '${l}' and '${r}'`);
          return 'unknown';
        }
        return l !== 'unknown' ? l : r;
      }
      case 'ternary': {
        inferExpr(e.cond);
        const t1 = inferExpr(e.thenExpr);
        inferExpr(e.elseExpr);
        return t1;
      }
      case 'structLit': {
        const sf = structs.get(e.name);
        if (!sf) {
          err(e.line, e.col, 'E0203', `undefined struct '${e.name}'`);
          return 'unknown';
        }
        for (const f of e.fields) {
          const ft = sf.get(f.name);
          const vt = inferExpr(f.value);
          if (!ft) {
            err(e.line, e.col, 'E0204', `unknown field '${f.name}' on struct '${e.name}'`);
          } else if (!compatible(ft, vt)) {
            err(e.line, e.col, 'E0205', `field '${f.name}' expects '${ft}', got '${vt}'`);
          }
        }
        return e.name;
      }
      case 'member': {
        const ot = inferExpr(e.object);
        const base = ot.startsWith('*') ? ot.slice(1) : ot;
        if (isOptional(base)) {
          err(e.line, e.col, 'E0302', `cannot access field '${e.field}' on nullable '${base}' without a null check`);
          return 'unknown';
        }
        const sf = structs.get(base);
        if (sf && sf.has(e.field)) return sf.get(e.field)!;
        return 'unknown';
      }
      case 'index': {
        const ot = inferExpr(e.object);
        inferExpr(e.index);
        if (ot.startsWith('[') && ot.endsWith(']')) return ot.slice(1, -1);
        return 'unknown';
      }
      case 'call': {
        for (const a of e.args) inferExpr(a);
        if (e.callee.kind === 'ident') {
          const name = e.callee.name;
          if (INT_TYPES.has(name) || FLOAT_TYPES.has(name) || name === 'bool' || name === 'string') return name;
          if (BUILTINS.has(name)) return 'void';
          const fn = funcs.get(name);
          if (!fn) {
            err(e.line, e.col, 'E0206', `undefined function '${name}'`);
            return 'unknown';
          }
          if (e.args.length !== fn.params.length) {
            err(e.line, e.col, 'E0207', `function '${name}' expects ${fn.params.length} argument(s), got ${e.args.length}`);
          }
          return fn.retType ?? 'void';
        }
        if (e.callee.kind === 'member') {
          const ot = inferExpr(e.callee.object);
          const base = ot.startsWith('*') ? ot.slice(1) : ot;
          for (const imp of program.impls) {
            if (imp.target === base) {
              const m = imp.methods.find((mm) => mm.name === e.callee.kind && false) ||
                        imp.methods.find((mm) => mm.name === (e.callee as { field: string }).field);
              if (m) return m.retType ?? 'void';
            }
          }
        }
        return 'unknown';
      }
    }
  }

  function checkBlock(block: Block, expectedRet: string | null) {
    push();
    for (const s of block.stmts) checkStmt(s, expectedRet);
    if (block.tail) {
      const tt = inferExpr(block.tail);
      if (expectedRet && expectedRet !== 'void' && !compatible(expectedRet, tt)) {
        err(block.tail.line, block.tail.col, 'E0208', `expected return type '${expectedRet}', got '${tt}'`);
      }
    }
    pop();
  }

  function checkStmt(s: Stmt, expectedRet: string | null) {
    switch (s.kind) {
      case 'var': {
        const initType = inferExpr(s.init);
        if (s.typeAnnot) {
          if (initType === 'null' && !isOptional(s.typeAnnot)) {
            err(s.line, s.col, 'E0301', `cannot assign null to non-optional type '${s.typeAnnot}'`);
          } else if (!compatible(s.typeAnnot, initType)) {
            err(s.line, s.col, 'E0209', `cannot assign '${initType}' to '${s.typeAnnot}'`);
          }
          def(s.name, { type: s.typeAnnot, mutable: s.mutable, narrowedNonNull: false });
        } else {
          if (initType === 'null') {
            err(s.line, s.col, 'E0304', `cannot infer type from null for '${s.name}'; add explicit '?T' annotation`);
          }
          def(s.name, { type: initType, mutable: s.mutable, narrowedNonNull: false });
        }
        break;
      }
      case 'assign': {
        const vt = inferExpr(s.value);
        if (s.target.kind === 'ident') {
          const info = lookup(s.target.name);
          if (!info) {
            err(s.line, s.col, 'E0201', `undefined variable '${s.target.name}'`);
          } else {
            if (!info.mutable) {
              err(s.line, s.col, 'E0210', `cannot reassign immutable binding '${s.target.name}'`);
            }
            if (!compatible(info.type, vt)) {
              err(s.line, s.col, 'E0209', `cannot assign '${vt}' to '${info.type}'`);
            }
          }
        } else {
          inferExpr(s.target);
        }
        break;
      }
      case 'if': {
        inferExpr(s.cond);
        // Simple null-narrowing for `x != null`
        let narrowedVar: VarInfo | undefined;
        let prev = false;
        if (
          s.cond.kind === 'binary' &&
          s.cond.op === '!=' &&
          s.cond.left.kind === 'ident' &&
          s.cond.right.kind === 'null'
        ) {
          narrowedVar = lookup(s.cond.left.name);
          if (narrowedVar) {
            prev = narrowedVar.narrowedNonNull;
            narrowedVar.narrowedNonNull = true;
          }
        }
        checkBlock(s.thenBlock, expectedRet);
        if (narrowedVar) narrowedVar.narrowedNonNull = prev;
        if (s.elseBlock) checkBlock(s.elseBlock, expectedRet);
        break;
      }
      case 'while':
        inferExpr(s.cond);
        checkBlock(s.body, expectedRet);
        break;
      case 'for':
        inferExpr(s.start);
        inferExpr(s.end);
        push();
        def(s.varName, { type: 'i32', mutable: false, narrowedNonNull: false });
        checkBlock(s.body, expectedRet);
        pop();
        break;
      case 'return':
        if (s.value) {
          const rt = inferExpr(s.value);
          if (expectedRet && expectedRet !== 'void' && !compatible(expectedRet, rt)) {
            err(s.line, s.col, 'E0208', `expected return type '${expectedRet}', got '${rt}'`);
          }
        }
        break;
      case 'expr':
        inferExpr(s.expr);
        break;
      case 'break':
      case 'continue':
        break;
    }
  }

  function checkFunc(f: FuncDecl, selfStruct?: string) {
    push();
    for (const p of f.params) {
      def(p.name, { type: p.type, mutable: false, narrowedNonNull: false });
    }
    if (selfStruct) {
      // allow first param to be `self` or any name
    }
    checkBlock(f.body, f.retType);
    pop();
  }

  if (program.stmts.length > 0) {
    push();
    for (const st of program.stmts) checkStmt(st, null);
    pop();
  }
  for (const f of program.funcs) checkFunc(f);
  for (const imp of program.impls) {
    for (const m of imp.methods) checkFunc(m, imp.target);
  }

  return diagnostics;
}
