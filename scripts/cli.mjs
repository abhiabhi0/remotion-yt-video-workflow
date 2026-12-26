import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  discoverVideos,
  humanizeSlug,
  formatVideoLabel,
  inferFromPath,
  loadVideoConfig,
  PUBLIC_DIR,
  REPO_ROOT,
  resolveVideoArg,
} from './lib/projects.mjs';
import { generateRegistry } from './generate-registry.mjs';

function runCommand(cmd, args) {
  const result = spawnSync(cmd, args, {
    cwd: REPO_ROOT,
    stdio: 'inherit',
    shell: process.platform === 'win32' && cmd.endsWith('.cmd'),
  });
  if (result.error) {
    throw result.error;
  }
  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

function resolvePython(venvName) {
  const winPath = join(REPO_ROOT, venvName, 'Scripts', 'python.exe');
  if (existsSync(winPath)) return winPath;
  const posixPath = join(REPO_ROOT, venvName, 'bin', 'python');
  if (existsSync(posixPath)) return posixPath;
  return 'python';
}

function parseFlag(args, name) {
  const idx = args.indexOf(name);
  if (idx !== -1 && idx + 1 < args.length) return args[idx + 1];
  const eq = args.find((a) => a.startsWith(`${name}=`));
  return eq ? eq.slice(name.length + 1) : undefined;
}

function hasFlag(args, name) {
  return args.includes(name);
}

function handleNew(args) {
  const target = args[0];
  const { project, video } = resolveVideoArg(target);

  if (!/^(av|pc)-[a-z0-9-]+$/.test(project)) {
    throw new Error(`Invalid project name "${project}". Use lowercase kebab-case starting with av- or pc-.`);
  }
  if (!/^(long|short)-(en|hi)(-\d{2})?$/.test(video)) {
    throw new Error(`Invalid video name "${video}". Use e.g. long-en, long-hi, short-en-01, short-hi-01.`);
  }

  const videoDir = join(PUBLIC_DIR, project, video);
  if (existsSync(videoDir)) {
    throw new Error(`Video already exists at public/${project}/${video}/. Refusing to overwrite.`);
  }

  const { channel, format, language } = inferFromPath(project, video);
  const config = {
    id: `${project}-${video}`,
    title: `${humanizeSlug(project)} (${formatVideoLabel(video)})`,
    channel,
    format,
    language,
    width: format === 'short' ? 1080 : 1920,
    height: format === 'short' ? 1920 : 1080,
    fps: 30,
    voiceover: 'voiceover.wav',
    script: 'script.txt',
    timestamps: 'timestamps.json',
    tts: {
      model: 'kokoro',
      voice: language === 'hi' ? 'hf_alpha' : 'af_heart',
      speed: 1.0,
    },
  };

  mkdirSync(join(videoDir, 'assets'), { recursive: true });
  writeFileSync(join(videoDir, 'config.json'), JSON.stringify(config, null, 2) + '\n', 'utf8');
  writeFileSync(join(videoDir, 'script.txt'), '', 'utf8');

  generateRegistry();
  console.log(`Created public/${project}/${video}/ (id: ${config.id})`);
}

function handleVoiceover(args) {
  const target = args[0];
  const extra = args.slice(1);
  const { project, video } = resolveVideoArg(target);
  const { videoDir, config } = loadVideoConfig(project, video);
  const tts = config.tts ?? {};

  const model = parseFlag(extra, '--model') ?? tts.model ?? 'kokoro';
  const language = parseFlag(extra, '--language') ?? tts.language ?? config.language ?? 'en';
  const defaultVoice = model === 'supertonic' ? 'M5' : language === 'hi' ? 'hf_alpha' : 'af_heart';
  const voice = parseFlag(extra, '--voice') ?? tts.voice ?? defaultVoice;
  const speed = parseFlag(extra, '--speed') ?? (tts.speed !== undefined ? String(tts.speed) : undefined);
  const phonemizer = parseFlag(extra, '--phonemizer') ?? tts.phonemizer;

  const inputRel = parseFlag(extra, '--input') ?? config.script ?? 'script.txt';
  const inputPath = join(videoDir, inputRel);
  if (!existsSync(inputPath)) {
    throw new Error(`Missing script file: ${inputPath}`);
  }

  if (model === 'elevenlabs') {
    const outputRel = parseFlag(extra, '--output') ?? (config.voiceover?.endsWith('.mp3') ? config.voiceover : 'voiceover.mp3');
    const outputPath = join(videoDir, outputRel);
    const voiceId = parseFlag(extra, '--voice-id') ?? tts.voiceId;
    if (!voiceId) {
      throw new Error('ElevenLabs requires --voice-id <id> or tts.voiceId in config.json.');
    }
    const cmdArgs = [
      join(REPO_ROOT, 'scripts', 'generate-voiceover.mjs'),
      '--input', inputPath,
      '--voice-id', voiceId,
      '--language', language,
      '--output', outputPath,
    ];
    if (hasFlag(extra, '--dry-run')) cmdArgs.push('--dry-run');
    runCommand('node', cmdArgs);
    return;
  }

  const outputRel = parseFlag(extra, '--output') ?? config.voiceover ?? 'voiceover.wav';
  const outputPath = join(videoDir, outputRel);

  const venv = phonemizer === 'misaki' ? '.venv-tts-misaki' : '.venv-tts';
  const python = resolvePython(venv);

  if (hasFlag(extra, '--m5-v10')) {
    const cmdArgs = [
      join(REPO_ROOT, 'scripts', 'generate_m5_v10.py'),
      '--language', language,
      '--input', inputPath,
      '--output', outputPath,
    ];
    if (speed !== undefined) cmdArgs.push('--speed', speed);
    if (hasFlag(extra, '--dry-run')) cmdArgs.push('--dry-run');
    runCommand(python, cmdArgs);
    return;
  }

  const cmdArgs = [
    join(REPO_ROOT, 'scripts', 'generate_local_voiceover.py'),
    '--model', model,
    '--language', language,
    '--input', inputPath,
    '--output', outputPath,
  ];
  if (voice) cmdArgs.push('--voice', voice);
  if (speed !== undefined) cmdArgs.push('--speed', speed);
  if (phonemizer) cmdArgs.push('--phonemizer', phonemizer);

  // Forward any additional flags directly (skipping the ones we already resolved)
  const handled = new Set(['--model', '--language', '--voice', '--speed', '--phonemizer', '--input', '--output']);
  for (let i = 0; i < extra.length; i++) {
    const flag = extra[i];
    const flagName = flag.split('=')[0];
    if (handled.has(flagName)) {
      if (!flag.includes('=') && i + 1 < extra.length && !extra[i + 1].startsWith('--')) i++;
      continue;
    }
    cmdArgs.push(flag);
  }

  runCommand(python, cmdArgs);
}

function handleTimestamps(args) {
  const target = args[0];
  const extra = args.slice(1);
  const { project, video } = resolveVideoArg(target);
  const { videoDir, config } = loadVideoConfig(project, video);

  const audioRel =
    parseFlag(extra, '--audio') ??
    config.voiceover ??
    (existsSync(join(videoDir, 'voiceover.wav')) ? 'voiceover.wav' : 'voiceover.mp3');
  const audioPath = join(videoDir, audioRel);
  if (!existsSync(audioPath)) {
    throw new Error(`Missing voiceover audio: ${audioPath}`);
  }

  const outputRel = parseFlag(extra, '--output') ?? config.timestamps ?? 'timestamps.json';
  const outputPath = join(videoDir, outputRel);
  const model = parseFlag(extra, '--model') ?? (extra[0] && !extra[0].startsWith('--') ? extra[0] : undefined);
  const language = parseFlag(extra, '--language') ?? config.language ?? 'en';

  const python = resolvePython('.venv-whisper');
  const cmdArgs = [
    join(REPO_ROOT, 'scripts', 'generate_timestamps.py'),
    '--audio', audioPath,
    '--output', outputPath,
    '--language', language,
  ];
  if (model) cmdArgs.push('--model', model);
  runCommand(python, cmdArgs);
}

function handlePreview(args) {
  const target = args[0];
  const { project, video } = resolveVideoArg(target);
  const { config } = loadVideoConfig(project, video);
  generateRegistry();
  console.log(`Previewing ${project}/${video} (Composition ID: ${config.id})`);
  runCommand('npx.cmd', ['remotion', 'studio']);
}

function handleStudio() {
  generateRegistry();
  runCommand('npx.cmd', ['remotion', 'studio']);
}

function handleRender(args) {
  const target = args[0];
  const extra = args.slice(1);
  const { project, video } = resolveVideoArg(target);
  const { config } = loadVideoConfig(project, video);
  generateRegistry();

  const outDir = join(REPO_ROOT, 'out', project);
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, `${video}.mp4`);

  const hasConcurrency = extra.some((a) => a.startsWith('--concurrency'));
  const cmdArgs = ['remotion', 'render', 'src/index.ts', config.id, outPath];
  if (!hasConcurrency) cmdArgs.push('--concurrency=2');
  cmdArgs.push(...extra);

  console.log(`Rendering ${config.id} -> out/${project}/${video}.mp4`);
  runCommand('npx.cmd', cmdArgs);
}

function handleProjects() {
  const entries = discoverVideos();
  if (entries.length === 0) {
    console.log('No projects found under public/.');
    return;
  }
  const rows = entries.map((e) => ({
    path: `${e.project}/${e.video}`,
    id: e.config?.id ?? '-',
    channel: e.config?.channel ?? '-',
    format: e.config?.format ?? '-',
    lang: e.config?.language ?? '-',
    custom: e.hasCustomEntry ? 'yes' : 'template',
    voiceover: e.hasVoiceover ? 'yes' : 'no',
    status: e.valid ? 'ok' : e.errors.join(', '),
  }));
  console.table(rows);
}

function main() {
  const [command, ...args] = process.argv.slice(2);
  switch (command) {
    case 'new':
      handleNew(args);
      break;
    case 'voiceover':
      handleVoiceover(args);
      break;
    case 'timestamps':
      handleTimestamps(args);
      break;
    case 'preview':
      handlePreview(args);
      break;
    case 'studio':
      handleStudio();
      break;
    case 'render':
      handleRender(args);
      break;
    case 'projects':
      handleProjects();
      break;
    default:
      console.error(
        'Usage: node scripts/cli.mjs <new|voiceover|timestamps|preview|studio|render|projects> [project/video] [options]',
      );
      process.exitCode = 1;
  }
}

try {
  main();
} catch (err) {
  console.error(`Error: ${err.message}`);
  process.exitCode = 1;
}
