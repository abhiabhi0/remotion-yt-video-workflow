// Representative stills only. This deliberately does not render a video.
import { mkdirSync, writeFileSync, copyFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { bundle } from "@remotion/bundler";
import {
  openBrowser,
  selectComposition,
  renderStill,
} from "@remotion/renderer";
const output = "out/one-consciousness-preview";
const withCaptions = process.argv.includes("--captions");
mkdirSync(output, { recursive: true });
const publicDir = resolve(output, "public");
for (const path of [
  "data/AV-YT-Long-en/one-consciousness/timeline.json",
  "audio/AV-YT-Long-en/voiceover.wav",
]) {
  mkdirSync(dirname(resolve(publicDir, path)), { recursive: true });
  copyFileSync(resolve("public", path), resolve(publicDir, path));
}
const serveUrl = await bundle({
  entryPoint: resolve("src/index.ts"),
  outDir: resolve(output, "bundle"),
  publicDir,
  rspack: true,
});
const browser = await openBrowser("chrome");
try {
  const composition = await selectComposition({
    serveUrl,
    id: "LongBookVideo",
    puppeteerInstance: browser,
    inputProps: { showSubtitles: withCaptions },
  });
  writeFileSync(
    `${output}/metadata.json`,
    JSON.stringify(
      {
        id: composition.id,
        durationInFrames: composition.durationInFrames,
        fps: composition.fps,
        width: composition.width,
        height: composition.height,
      },
      null,
      2,
    ),
  );
  const requestedSeconds = process.argv.slice(2).filter((arg) => arg !== "--captions");
  const seconds = requestedSeconds.length
    ? requestedSeconds.map(Number)
    : [
        0, 10, 26, 50, 73, 90, 108, 124, 128, 138, 150, 159, 176, 194, 207,
        223.9,
      ];
  for (const second of seconds) {
    await renderStill({
      serveUrl,
      composition,
      puppeteerInstance: browser,
      frame: Math.min(
        composition.durationInFrames - 1,
        Math.round(second * composition.fps),
      ),
      output: `${output}/frame-${String(second).replace(".", "_")}${withCaptions ? "-captions" : ""}.png`,
      scale: 0.5,
      imageFormat: "png",
      logLevel: "error",
    });
    console.log(`Checked frame ${second}s`);
  }
} finally {
  await browser.close({ silent: true });
}
