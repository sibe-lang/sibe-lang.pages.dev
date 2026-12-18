import { lex, type Diagnostic } from './lexer';
import { parse, type Block, type Expr, type FuncDecl, type Program, type Stmt } from './parser';
import { check } from './sema';

export interface RunResult {
  ok: boolean;
  stdout: string;
  diagnostics: Diagnostic[];
  exitCode: number;
  elapsedMs: number;
}

class ReturnSignal {
  constructor(public value: unknown) {}
}
class BreakSignal {}
class ContinueSignal {}

function formatString(fmt: string, args: unknown[], lookup: (name: string) => unknown): string {
  let argIdx = 0;
  return fmt.replace(/\{([^}]*)\}/g, (_, key: string) => {
    if (key === '') {
      const v = argIdx < args.length ? args[argIdx++] : '';
      return formatVal(v);
    }
    const v = lookup(key.trim());
    return v !== undefined ? formatVal(v) : `{${key}}`;
  });
}

function formatVal(v: unknown): string {
  if (v === null || v === undefined) return 'null';
  if (Array.isArray(v)) return '[' + v.map(formatVal).join(', ') + ']';
  if (typeof v === 'object' && (v as Record<string, unknown>).__struct) {
    const obj = { ...(v as Record<string, unknown>) };
    const name = obj.__struct;
    delete obj.__struct;
    const fields = Object.entries(obj).map(([k, val]) => `${k}: ${formatVal(val)}`).join(', ');
    return `${name}{${fields}}`;
  }
  return String(v);
}

export function runSibe(source: string, mode: 'run' | 'test' = 'run'): RunResult {
  const t0 = performance.now();
  const { tokens, diagnostics: lexDiags } = lex(source);
  const { program, diagnostics: parseDiags } = parse(tokens);
  const semaDiags = check(program);
  const diagnostics = [...lexDiags, ...parseDiags, ...semaDiags];

  if (diagnostics.some((d) => d.level === 'error')) {
    return {
      ok: false,
      stdout: '',
      diagnostics,
      exitCode: 1,
      elapsedMs: Math.round((performance.now() - t0) * 100) / 100,
    };
  }

  let stdout = '';
  let steps = 0;
  const MAX_STEPS = 200_000;

  const funcs = new Map<string, FuncDecl>();
  for (const f of program.funcs) funcs.set(f.name, f);

  const scopes: Map<string, unknown>[] = [];
  const push = () => scopes.push(new Map());
  const pop = () => scopes.pop();
  const setVar = (name: string, val: unknown) => {
    for (let i = scopes.length - 1; i >= 0; i--) {
      if (scopes[i].has(name)) {
        scopes[i].set(name, val);
        return;
      }
    }
    scopes[scopes.length - 1].set(name, val);
  };
  const getVar = (name: string): unknown => {
    for (let i = scopes.length - 1; i >= 0; i--) {
      if (scopes[i].has(name)) return scopes[i].get(name);
    }
    return undefined;
  };

  function tick() {
    if (++steps > MAX_STEPS) throw new Error('execution step limit exceeded (infinite loop?)');
  }

  function evalExpr(e: Expr): unknown {
    tick();
    switch (e.kind) {
      case 'int':
      case 'float':
      case 'string':
      case 'bool':
        return e.value;
      case 'null':
        return null;
      case 'ident':
        return getVar(e.name);
      case 'array':
        return e.items.map(evalExpr);
      case 'structLit': {
        const obj: Record<string, unknown> = { __struct: e.name };
        for (const f of e.fields) obj[f.name] = evalExpr(f.value);
        return obj;
      }
      case 'member': {
        const obj = evalExpr(e.object) as Record<string, unknown> | null;
        if (obj === null || obj === undefined) throw new Error('null pointer dereference');
        if (e.field === 'len' && Array.isArray(obj)) return obj.length;
        return obj[e.field];
      }
      case 'index': {
        const obj = evalExpr(e.object) as unknown[];
        const idx = Number(evalExpr(e.index));
        return obj[idx];
      }
      case 'unary': {
        const v = evalExpr(e.expr);
        return e.op === '!' ? !v : -(v as number);
      }
      case 'binary': {
        if (e.op === '&&') return Boolean(evalExpr(e.left)) && Boolean(evalExpr(e.right));
        if (e.op === '||') return Boolean(evalExpr(e.left)) || Boolean(evalExpr(e.right));
        const l = evalExpr(e.left) as any;
        const r = evalExpr(e.right) as any;
        switch (e.op) {
          case '+': return l + r;
          case '-': return l - r;
          case '*': return l * r;
          case '/': return typeof l === 'number' && typeof r === 'number' && Number.isInteger(l) && Number.isInteger(r) ? Math.trunc(l / r) : l / r;
          case '%': return l % r;
          case '==': return l === r;
          case '!=': return l !== r;
          case '<': return l < r;
          case '<=': return l <= r;
          case '>': return l > r;
          case '>=': return l >= r;
        }
        return null;
      }
      case 'ternary':
        return evalExpr(e.cond) ? evalExpr(e.thenExpr) : evalExpr(e.elseExpr);
      case 'call': {
        const args = e.args.map(evalExpr);
        if (e.callee.kind === 'ident') {
          const name = e.callee.name;
          if (name === 'println' || name === 'print') {
            const text = args.length > 0 && typeof args[0] === 'string'
              ? formatString(args[0], args.slice(1), getVar)
              : args.map(formatVal).join(' ');
            stdout += text + (name === 'println' ? '\n' : '');
            return null;
          }
          if (name === 'format') {
            return typeof args[0] === 'string' ? formatString(args[0], args.slice(1), getVar) : '';
          }
          if (name === 'assert') {
            if (!args[0]) throw new Error(String(args[1] || 'assertion failed'));
            return null;
          }
          if (name === 'assertEq') {
            if (args[0] !== args[1]) throw new Error(`assertion failed: expected ${formatVal(args[1])}, got ${formatVal(args[0])}`);
            return null;
          }
          if (['i8', 'i16', 'i32', 'i64', 'isize', 'u8', 'u16', 'u32', 'u64', 'usize'].includes(name)) {
            return Math.trunc(Number(args[0]));
          }
          if (name === 'f32' || name === 'f64') return Number(args[0]);
          if (name === 'bool') return Boolean(args[0]);
          if (name === 'string') return formatVal(args[0]);

          const fn = funcs.get(name);
          if (fn) return callFunc(fn, args);
        }
        if (e.callee.kind === 'member') {
          const recv = evalExpr(e.callee.object);
          const mName = e.callee.field;
          if (Array.isArray(recv)) {
            if (mName === 'len') return recv.length;
            if (mName === 'push') { recv.push(args[0]); return null; }
            if (mName === 'pop') return recv.pop() ?? null;
            if (mName === 'join') return recv.map(formatVal).join(String(args[0] ?? ''));
          }
          if (recv && typeof recv === 'object' && (recv as Record<string, unknown>).__struct) {
            const stName = String((recv as Record<string, unknown>).__struct);
            for (const imp of program.impls) {
              if (imp.target === stName) {
                const m = imp.methods.find((mm) => mm.name === mName);
                if (m) return callFunc(m, [recv, ...args]);
              }
            }
          }
        }
        return null;
      }
    }
  }

  function execBlock(b: Block): unknown {
    push();
    try {
      for (const s of b.stmts) execStmt(s);
      if (b.tail) return evalExpr(b.tail);
      return null;
    } finally {
      pop();
    }
  }

  function execStmt(s: Stmt) {
    tick();
    switch (s.kind) {
      case 'var':
        scopes[scopes.length - 1].set(s.name, evalExpr(s.init));
        break;
      case 'assign': {
        const val = evalExpr(s.value);
        if (s.target.kind === 'ident') {
          setVar(s.target.name, val);
        } else if (s.target.kind === 'member') {
          const obj = evalExpr(s.target.object) as Record<string, unknown>;
          if (obj) obj[s.target.field] = val;
        } else if (s.target.kind === 'index') {
          const arr = evalExpr(s.target.object) as unknown[];
          const idx = Number(evalExpr(s.target.index));
          if (arr) arr[idx] = val;
        }
        break;
      }
      case 'if':
        if (evalExpr(s.cond)) execBlock(s.thenBlock);
        else if (s.elseBlock) execBlock(s.elseBlock);
        break;
      case 'while':
        while (evalExpr(s.cond)) {
          try {
            execBlock(s.body);
          } catch (sig) {
            if (sig instanceof BreakSignal) break;
            if (sig instanceof ContinueSignal) continue;
            throw sig;
          }
        }
        break;
      case 'for': {
        const start = Number(evalExpr(s.start));
        const end = Number(evalExpr(s.end));
        for (let i = start; i < end; i++) {
          push();
          scopes[scopes.length - 1].set(s.varName, i);
          try {
            execBlock(s.body);
          } catch (sig) {
            if (sig instanceof BreakSignal) { pop(); break; }
            if (sig instanceof ContinueSignal) { pop(); continue; }
            pop();
            throw sig;
          }
          pop();
        }
        break;
      }
      case 'return':
        throw new ReturnSignal(s.value ? evalExpr(s.value) : null);
      case 'break':
        throw new BreakSignal();
      case 'continue':
        throw new ContinueSignal();
      case 'expr':
        evalExpr(s.expr);
        break;
    }
  }

  function callFunc(fn: FuncDecl, args: unknown[]): unknown {
    push();
    for (let i = 0; i < fn.params.length; i++) {
      scopes[scopes.length - 1].set(fn.params[i].name, args[i]);
    }
    try {
      return execBlock(fn.body);
    } catch (sig) {
      if (sig instanceof ReturnSignal) return sig.value;
      throw sig;
    } finally {
      pop();
    }
  }

  let exitCode = 0;
  try {
    if (mode === 'test') {
      const tests = program.funcs.filter((f) => f.isTest);
      stdout += `running ${tests.length} test(s)\n`;
      let passed = 0;
      let failed = 0;
      for (const tf of tests) {
        const st = performance.now();
        try {
          callFunc(tf, []);
          const ms = Math.round(performance.now() - st);
          stdout += `  [PASS] ${tf.name} (${ms}ms)\n`;
          passed++;
        } catch (err) {
          const ms = Math.round(performance.now() - st);
          stdout += `    ${err instanceof Error ? err.message : String(err)}\n`;
          stdout += `  [FAIL] ${tf.name} (${ms}ms)\n`;
          failed++;
        }
      }
      stdout += `\ntest result: ${failed === 0 ? 'ok' : 'FAILED'}. ${passed} passed; ${failed} failed\n`;
      exitCode = failed === 0 ? 0 : 1;
    } else {
      const mainFn = funcs.get('main');
      if (!mainFn) {
        diagnostics.push({
          level: 'error',
          code: 'E0299',
          line: 1,
          col: 1,
          message: "no 'main' function found",
        });
        exitCode = 1;
      } else {
        callFunc(mainFn, []);
      }
    }
  } catch (err) {
    stdout += `\nruntime error: ${err instanceof Error ? err.message : String(err)}\n`;
    exitCode = 1;
  }

  return {
    ok: exitCode === 0 && !diagnostics.some((d) => d.level === 'error'),
    stdout,
    diagnostics,
    exitCode,
    elapsedMs: Math.round((performance.now() - t0) * 100) / 100,
  };
}
