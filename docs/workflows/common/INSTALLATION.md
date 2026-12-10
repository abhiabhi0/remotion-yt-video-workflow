# Shared skill installation and verification

The repository already vendors a substantial skill catalog in `.agents/skills/<name>/SKILL.md`. These are **agent instructions**, not automatically installed system binaries or paid API entitlements. Before adding new skills compare their capabilities against [skill-selection.md](skill-selection.md).

## Layout

- Canonical agent skill location: `.agents/skills/`.
- Antigravity discovers canonical skills there.
- Claude Code uses `.claude/skills/` links to canonical skills (on systems preserving symlinks). If links fail on Windows, read canonical `SKILL.md` directly or configure links/junctions using the agent's supported setup instructions.
- Universal custom skills added by this change: `research-and-verification`, `instructional-storytelling`, `visual-explanation-design`, `production-quality-gates`.
- Existing `video-production` is the common orchestration skill, not another channel-specific installation.
- This repository does **not** require separate copies for technical versus spiritual workflows.

## Check local inventory

```bash
# POSIX / Git Bash
find .agents/skills -name SKILL.md -type f | sort
# Quick validation of universal skills
for s in video-production research-and-verification instructional-storytelling visual-explanation-design production-quality-gates; do
  test -f ".agents/skills/$s/SKILL.md" || echo "Missing: $s"
done
```

`npm ci` installs dependencies declared by the existing lock file, **not** optional providers such as Manim, paid generation engines, local TTS or FFmpeg. Check each selected skill's prerequisites before invoking it, and always use local/free fallbacks. Avoid duplicating existing skills merely to match an alternate label.

For new content invoke the master `video-production` skill and choose the exact slot. Run the QA gate and preview before final render.
