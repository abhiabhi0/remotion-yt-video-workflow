import { execSync } from 'node:child_process';
import { existsSync, statSync } from 'node:fs';
import { resolve } from 'node:path';

const REPO_ROOT = resolve(import.meta.dirname, '..');
const GEMINI_MAX_BYTES = 100 * 1_000_000;
const GEMINI_MAX_FILES = 5000;

function main() {
  const raw = execSync('git ls-files -z', {
    cwd: REPO_ROOT,
    maxBuffer: 50 * 1024 * 1024,
  }).toString('utf8');

  const files = raw.split('\0').filter(Boolean);
  let totalBytes = 0;
  let missingOnDisk = 0;
  const byDir = new Map();
  const fileEntries = [];

  for (const relPath of files) {
    const absPath = resolve(REPO_ROOT, relPath);
    if (!existsSync(absPath)) {
      missingOnDisk++;
      continue;
    }
    const size = statSync(absPath).size;
    totalBytes += size;
    fileEntries.push({ path: relPath, size });

    const parts = relPath.split('/');
    const dirKey = parts.length > 1 ? parts.slice(0, Math.min(2, parts.length - 1)).join('/') : '(root)';
    const cur = byDir.get(dirKey) ?? { count: 0, bytes: 0 };
    cur.count += 1;
    cur.bytes += size;
    byDir.set(dirKey, cur);
  }

  const totalMb = totalBytes / 1_000_000;
  const topDirs = [...byDir.entries()]
    .sort((a, b) => b[1].bytes - a[1].bytes)
    .slice(0, 10);
  const topFiles = fileEntries.sort((a, b) => b.size - a.size).slice(0, 15);

  console.log('=== Git Tracked Repository Size ===');
  console.log(`Tracked files : ${files.length.toLocaleString()}`);
  console.log(`Tracked size  : ${totalMb.toFixed(2)} MB (decimal)`);
  if (missingOnDisk > 0) {
    console.log(`Missing local : ${missingOnDisk} tracked file(s) not present on disk`);
  }

  console.log('\nLargest directories:');
  for (const [dir, info] of topDirs) {
    console.log(
      `  ${dir.padEnd(32)} ${String(info.count).padStart(6)} files  ${(info.bytes / 1_000_000).toFixed(2).padStart(8)} MB`,
    );
  }

  console.log('\nTop 15 largest tracked files:');
  for (const entry of topFiles) {
    console.log(`  ${(entry.size / 1_000_000).toFixed(2).padStart(8)} MB  ${entry.path}`);
  }

  const sizeOk = totalBytes <= GEMINI_MAX_BYTES;
  const countOk = files.length <= GEMINI_MAX_FILES;
  console.log('\nGemini GitHub import limits:');
  console.log(`  Size <= 100 MB  : ${sizeOk ? 'PASS' : 'FAIL'} (${totalMb.toFixed(2)} MB)`);
  console.log(`  Files <= 5,000  : ${countOk ? 'PASS' : 'FAIL'} (${files.length})`);

  if (!sizeOk || !countOk) {
    process.exitCode = 1;
  }
}

main();
