import { randomUUID } from 'node:crypto';
import { existsSync } from 'node:fs';
import { link, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, extname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const usage = 'node scripts/generate-voiceover.mjs --input narration.txt --voice-id VOICE_ID --language en|hi --output voiceover.mp3 [--dry-run]';

function generateAudio(text, voiceId, language, apiKey) {
  const url = new URL('wss://api.elevenlabs.io/v1/text-to-dialogue/stream-input');
  url.search = new URLSearchParams({
    model_id: 'eleven_v4_turbo',
    output_format: 'mp3_44100_128',
    language_code: language,
  });

  return new Promise((resolveAudio, rejectAudio) => {
    const socket = new WebSocket(url);
    const chunks = [];
    const timeout = setTimeout(() => finish(new Error('ElevenLabs timed out.')), 300_000);

    function finish(error) {
      clearTimeout(timeout);
      socket.close();
      if (error) {
        rejectAudio(error);
      } else {
        resolveAudio(Buffer.concat(chunks));
      }
    }

    socket.addEventListener('open', () => {
      socket.send(JSON.stringify({ voices: [voiceId], xi_api_key: apiKey }));
      // Keep one speaker turn while sending manageable input frames.
      for (const part of text.match(/[\s\S]{1,1000}(?:[^\s]*[\s]+|$)|[\s\S]+$/gu)) {
        socket.send(JSON.stringify({ inputs: [{ text: part, voice_id: voiceId }] }));
      }
      socket.send(JSON.stringify({ close_socket: true }));
    });

    socket.addEventListener('message', ({ data }) => {
      try {
        const message = JSON.parse(data);
        if (message.error) {
          const error = message.error;
          const details = [message.code, message.message, error.code, error.status, error.message, error]
            .filter((value) => typeof value === 'string' && value.trim())
            .map((value) => value.replaceAll(apiKey, '[redacted]'));
          finish(new Error(`ElevenLabs rejected generation: ${[...new Set(details)].join(' — ') || 'no error details returned'}`));
          return;
        }
        if (message.audio) chunks.push(Buffer.from(message.audio, 'base64'));
        if (message.is_final) {
          finish(chunks.some((chunk) => chunk.length) ? undefined : new Error('ElevenLabs returned no audio.'));
        }
      } catch {
        finish(new Error('Could not read the ElevenLabs response.'));
      }
    });

    socket.addEventListener('error', () => finish(new Error('Could not connect to ElevenLabs.')));
    socket.addEventListener('close', ({ code }) => finish(new Error(`ElevenLabs closed before completing the audio (code ${code}).`)));
  });
}

async function main() {
  const { values } = parseArgs({
    options: {
      input: { type: 'string' },
      'voice-id': { type: 'string' },
      language: { type: 'string' },
      output: { type: 'string' },
      'dry-run': { type: 'boolean' },
      help: { type: 'boolean' },
    },
  });
  if (values.help) {
    console.log(usage);
    return;
  }

  const { input, output, language, 'voice-id': voiceId } = values;
  if (!input || !output || !voiceId?.trim() || !['en', 'hi'].includes(language)) {
    throw new Error(usage);
  }
  if (extname(output).toLowerCase() !== '.mp3') throw new Error('Output must end in .mp3.');
  if (existsSync(output)) throw new Error(`Output already exists. Choose a new filename: ${resolve(output)}`);

  const narration = (await readFile(input, 'utf8')).trim();
  if (!narration) throw new Error('The narration file is empty.');

  if (values['dry-run']) {
    console.log(`Ready: ${[...narration].length} characters, language ${language}, output ${resolve(output)}`);
    return;
  }

  if (typeof WebSocket !== 'function') throw new Error('Run this command with Node.js 22 or newer.');
  const envPath = fileURLToPath(new URL('../.env', import.meta.url));
  if (!process.env.ELEVENLABS_API_KEY && existsSync(envPath)) process.loadEnvFile(envPath);
  const apiKey = process.env.ELEVENLABS_API_KEY?.trim();
  if (!apiKey) throw new Error('Set ELEVENLABS_API_KEY in the environment or repo .env.');

  await mkdir(dirname(resolve(output)), { recursive: true });
  const audio = await generateAudio(narration, voiceId, language, apiKey);
  const temporary = `${output}.${randomUUID()}.tmp`;
  try {
    await writeFile(temporary, audio, { flag: 'wx' });
    // Publish the finished file atomically and fail if the destination was taken.
    await link(temporary, output);
  } finally {
    await rm(temporary, { force: true });
  }
  console.log(`Wrote ${resolve(output)}`);
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
