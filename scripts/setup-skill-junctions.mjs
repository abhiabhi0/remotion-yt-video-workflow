import { execFileSync } from 'node:child_process';
import { existsSync, lstatSync, mkdirSync, readdirSync, symlinkSync } from 'node:fs';
import { join, resolve } from 'node:path';

const REPO_ROOT = resolve(import.meta.dirname, '..');
const CANONICAL_DIR = join(REPO_ROOT, '.agents', 'skills');
const CLAUDE_DIR = join(REPO_ROOT, '.claude', 'skills');

function main() {
  if (!existsSync(CANONICAL_DIR)) {
    throw new Error(`Missing canonical skills directory: ${CANONICAL_DIR}`);
  }
  mkdirSync(CLAUDE_DIR, { recursive: true });

  let created = 0;
  let existing = 0;

  for (const entry of readdirSync(CANONICAL_DIR, { withFileTypes: true })) {
    if (!entry.isDirectory() && !entry.isSymbolicLink()) continue;
    const target = join(CANONICAL_DIR, entry.name);
    const linkPath = join(CLAUDE_DIR, entry.name);

    if (existsSync(linkPath)) {
      const stat = lstatSync(linkPath);
      if (stat.isSymbolicLink() || stat.isDirectory()) {
        existing++;
        continue;
      }
    }

    if (process.platform === 'win32') {
      execFileSync('cmd.exe', ['/c', 'mklink', '/J', linkPath, target], { stdio: 'ignore' });
    } else {
      symlinkSync(target, linkPath, 'dir');
    }
    created++;
  }

  console.log(`Skill junctions verified: ${existing} existing, ${created} created.`);
}

main();
