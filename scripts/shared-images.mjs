// Validate the shared library; optionally restore old paths without overwriting drafts.
import {readFileSync, existsSync, mkdirSync, copyFileSync, constants} from 'node:fs';
import {createHash} from 'node:crypto';
import {resolve, dirname, sep} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const library = resolve(root, 'public/shared/images');
const imageRoot = resolve(root, 'public/images');
const manifest = JSON.parse(readFileSync(resolve(library, 'manifest.json'), 'utf8'));
const restore = process.argv.includes('--restore-legacy');
const hash = (path) => createHash('sha256').update(readFileSync(path)).digest('hex');
function within(base, path) {
  const result = resolve(base, path);
  if (!result.startsWith(base + sep)) throw new Error(`Unsafe image path: ${path}`);
  return result;
}
let restored = 0;
let different = 0;
for (const asset of manifest.assets) {
  const source = within(library, asset.file);
  if (hash(source) !== asset.sha256) throw new Error(`Checksum mismatch: ${asset.file}`);
  for (const legacy of asset.legacyPaths) {
    const target = within(imageRoot, legacy);
    if (existsSync(target)) {
      if (hash(target) !== asset.sha256) {
        different++;
        console.warn(`Preserved modified local image: ${legacy}`);
      }
    } else if (restore) {
      mkdirSync(dirname(target), {recursive: true});
      copyFileSync(source, target, constants.COPYFILE_EXCL);
      restored++;
    }
  }
}
console.log(`Verified ${manifest.assets.length} shared images; restored ${restored} legacy paths; preserved ${different} modified local images.`);
