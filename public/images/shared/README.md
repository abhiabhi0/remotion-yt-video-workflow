# Shared image library

Reusable artwork for every channel, language, Short and long-form workflow. This is the canonical, Git-trackable home for these images. Browse [the visual catalog](CATALOG.md) and [the provenance and checksum manifest](manifest.json).

Use images directly in Remotion:

```tsx
<Img src={staticFile('images/shared/cinema/film.png')} />
```

Collections: `shorts-art` (portrait sheets), `cinema` (cinema illustrations), `yoga-vasishtha` (painted metaphors), `gunas` (SVG illustrations and PNG versions), and `temples` (generated sanctum).

Existing ignored image paths remain as compatibility copies for older drafts and historical compositions. On a fresh clone, run `node scripts/shared-images.mjs --restore-legacy` to restore missing copies. It never overwrites an existing draft asset. Run `node scripts/shared-images.mjs` to verify checksums.

New workflows should reference this library directly. Search the catalog before generating more images. Add new artwork here with a descriptive name and a manifest entry containing its source, author/provider if known, permission record, original paths and SHA-256. Keep downloaded stock, private inputs, QA screenshots, audio, scripts and renders outside this folder.

Provenance is taken from existing local asset records and the owner's request to share generated workspace images. Some older artwork has no saved provider or prompt record; these gaps are explicitly recorded. No new blanket license or public-domain claim is granted. Preserve third-party attribution when using any separately sourced media.

The folder is eligible for a normal Git commit; no force-add is needed. This migration does not commit or push changes.
