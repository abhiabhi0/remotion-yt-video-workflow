import { existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const envPath = resolve(dirname(fileURLToPath(import.meta.url)), "..", ".env");
if (!process.env.ELEVENLABS_API_KEY && existsSync(envPath)) {
  process.loadEnvFile(envPath);
}

const { ElevenLabsClient } = await import("@elevenlabs/elevenlabs-js");

/**
 * Shared server-side ElevenLabs SDK client.
 * Loads `.env` into `process.env` before importing the SDK when `ELEVENLABS_API_KEY` is not already set.
 */
export const elevenlabs = new ElevenLabsClient();
