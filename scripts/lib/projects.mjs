import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';

export const REPO_ROOT = resolve(import.meta.dirname, '../..');
export const PUBLIC_DIR = join(REPO_ROOT, 'public');
export const PROJECTS_SRC_DIR = join(REPO_ROOT, 'src', 'projects');

const ACRONYMS = new Set(['vbt', 'lru', 'grpc', 'db', 'hi', 'en', 'api', 'ttl', 'ai']);

export function humanizeSlug(slug) {
  return slug
    .replace(/^(av|pc)-/, '')
    .split('-')
    .map((part) => {
      if (/^\d+$/.test(part)) return part;
      if (ACRONYMS.has(part.toLowerCase())) return part.toUpperCase();
      return part.charAt(0).toUpperCase() + part.slice(1);
    })
    .join('-');
}

export function formatVideoLabel(video) {
  const parts = video.split('-');
  return parts
    .map((part) => {
      if (/^\d+$/.test(part)) return part;
      if (part === 'en' || part === 'hi') return part.toUpperCase();
      return part.charAt(0).toUpperCase() + part.slice(1);
    })
    .join(' ');
}

export function inferFromPath(project, video) {
  const channel = project.startsWith('pc-') ? 'pc' : 'av';
  const format = video.startsWith('short') ? 'short' : 'long';
  const language = video.includes('-hi') ? 'hi' : 'en';
  return { channel, format, language };
}

export function withConfigDefaults(project, video, rawConfig) {
  const inferred = inferFromPath(project, video);
  const channel = rawConfig.channel ?? inferred.channel;
  const format = rawConfig.format ?? inferred.format;
  const language = rawConfig.language ?? inferred.language;
  const width = rawConfig.width ?? (format === 'short' ? 1080 : 1920);
  const height = rawConfig.height ?? (format === 'short' ? 1920 : 1080);
  const fps = rawConfig.fps ?? 30;
  const id = rawConfig.id ?? `${project}-${video}`;
  const title = rawConfig.title ?? `${humanizeSlug(project)} (${formatVideoLabel(video)})`;

  return {
    ...rawConfig,
    id,
    title,
    channel,
    format,
    language,
    width,
    height,
    fps,
  };
}

export function validateConfig(project, video, config) {
  const errors = [];
  if (!config || typeof config !== 'object') {
    return ['config.json must be a JSON object'];
  }
  if (!config.id || typeof config.id !== 'string') errors.push('missing "id"');
  if (!config.title || typeof config.title !== 'string') errors.push('missing "title"');
  if (!['av', 'pc'].includes(config.channel)) errors.push(`invalid "channel": ${config.channel}`);
  if (!['long', 'short'].includes(config.format)) errors.push(`invalid "format": ${config.format}`);
  if (!['en', 'hi'].includes(config.language)) errors.push(`invalid "language": ${config.language}`);
  if (!Number.isFinite(config.width) || config.width <= 0) errors.push(`invalid "width": ${config.width}`);
  if (!Number.isFinite(config.height) || config.height <= 0) errors.push(`invalid "height": ${config.height}`);
  if (!Number.isFinite(config.fps) || config.fps <= 0) errors.push(`invalid "fps": ${config.fps}`);

  const videoDir = join(PUBLIC_DIR, project, video);
  for (const field of ['voiceover', 'script', 'timestamps', 'timeline']) {
    if (typeof config[field] === 'string' && config[field].trim()) {
      const target = join(videoDir, config[field]);
      if (!existsSync(target)) {
        errors.push(`missing ${field} file: ${project}/${video}/${config[field]}`);
      }
    }
  }
  return errors;
}

export function discoverVideos() {
  if (!existsSync(PUBLIC_DIR)) return [];
  const entries = [];
  const projectDirs = readdirSync(PUBLIC_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory() && d.name !== 'shared')
    .map((d) => d.name)
    .sort();

  for (const project of projectDirs) {
    const projectPath = join(PUBLIC_DIR, project);
    const videoDirs = readdirSync(projectPath, { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .map((d) => d.name)
      .sort();

    for (const video of videoDirs) {
      const videoDir = join(projectPath, video);
      const configPath = join(videoDir, 'config.json');
      if (!existsSync(configPath)) {
        entries.push({
          project,
          video,
          videoDir,
          configPath,
          valid: false,
          errors: ['missing config.json'],
          config: null,
          hasCustomEntry: existsSync(join(PROJECTS_SRC_DIR, project, video, 'index.tsx')),
        });
        continue;
      }

      try {
        const raw = JSON.parse(readFileSync(configPath, 'utf8'));
        const config = withConfigDefaults(project, video, raw);
        const errors = validateConfig(project, video, config);
        const hasCustomEntry = existsSync(join(PROJECTS_SRC_DIR, project, video, 'index.tsx'));
        const hasVoiceover = Boolean(
          config.voiceover && existsSync(join(videoDir, config.voiceover))
        ) || existsSync(join(videoDir, 'voiceover.wav')) || existsSync(join(videoDir, 'voiceover.mp3'));
        const hasScript = Boolean(
          config.script && existsSync(join(videoDir, config.script))
        ) || existsSync(join(videoDir, 'script.txt')) || existsSync(join(videoDir, 'script.json'));

        entries.push({
          project,
          video,
          videoDir,
          configPath,
          valid: errors.length === 0,
          errors,
          config,
          hasCustomEntry,
          hasVoiceover,
          hasScript,
          channelLabel: config.channel === 'pc' ? 'Programming-Channel' : 'Atmanam-Viddhi',
          projectLabel: humanizeSlug(project),
          videoLabel: formatVideoLabel(video),
        });
      } catch (err) {
        entries.push({
          project,
          video,
          videoDir,
          configPath,
          valid: false,
          errors: [`invalid JSON in config.json: ${err.message}`],
          config: null,
          hasCustomEntry: existsSync(join(PROJECTS_SRC_DIR, project, video, 'index.tsx')),
        });
      }
    }
  }
  return entries;
}

export function resolveVideoArg(arg) {
  if (!arg || !arg.includes('/')) {
    throw new Error('Specify a video as <project>/<video>, e.g. av-gita-02/long-en');
  }
  const parts = arg.replaceAll('\\', '/').split('/').filter(Boolean);
  if (parts.length !== 2) {
    throw new Error(`Invalid video path "${arg}". Expected <project>/<video>.`);
  }
  return { project: parts[0], video: parts[1] };
}

export function loadVideoConfig(project, video) {
  const videoDir = join(PUBLIC_DIR, project, video);
  const configPath = join(videoDir, 'config.json');
  if (!existsSync(configPath)) {
    throw new Error(`Missing config.json at public/${project}/${video}/config.json`);
  }
  const raw = JSON.parse(readFileSync(configPath, 'utf8'));
  const config = withConfigDefaults(project, video, raw);
  return { videoDir, configPath, config };
}

export function fileSizeMb(filePath) {
  return statSync(filePath).size / (1024 * 1024);
}
