import { readdirSync, readFileSync, mkdtempSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';

const docsDir = resolve('src/content/docs/en');
const sibeBin = resolve('../sibe/sibe.exe');

if (!existsSync(sibeBin)) {
  console.error(`sibe binary not found at ${sibeBin}`);
  process.exit(1);
}

const tmp = mkdtempSync(join(tmpdir(), 'sibe-doc-check-'));
let checked = 0;
let skipped = 0;
let failed = 0;

try {
  for (const file of readdirSync(docsDir).filter((f) => f.endsWith('.md')).sort()) {
    const full = join(docsDir, file);
    const text = readFileSync(full, 'utf8');
    const regex = /```sibe\s*\n([\s\S]*?)```/g;
    let m;
    let idx = 0;
    while ((m = regex.exec(text)) !== null) {
      idx++;
      const code = m[1];
      if (!code.includes('func main()')) {
        skipped++;
        continue;
      }
      checked++;
      const target = join(tmp, `${file.replace(/\.md$/, '')}_${idx}.sib`);
      writeFileSync(target, code, 'utf8');
      const res = spawnSync(sibeBin, ['check', target], { encoding: 'utf8' });
      if (res.status !== 0) {
        failed++;
        console.error(`[FAIL] ${file} (block #${idx}):\n${res.stderr || res.stdout}`);
      } else {
        console.log(`[PASS] ${file} (block #${idx})`);
      }
    }
  }
} finally {
  rmSync(tmp, { recursive: true, force: true });
}

console.log(`\nDoc example check: ${checked} checked, ${skipped} snippet(s) skipped, ${failed} failed.`);
process.exit(failed > 0 ? 1 : 0);
