import React from 'react';
import { Composition, Folder, staticFile, type CalculateMetadataFunction } from 'remotion';
import { getAudioDurationInSeconds } from '@remotion/media-utils';
import { PROJECT_REGISTRY, type RegistryEntry } from './generated/registry';

function createFallbackCalculateMetadata(
  entry: RegistryEntry,
): CalculateMetadataFunction<Record<string, unknown>> {
  return async ({ props }) => {
    const { config, assetBase } = entry;
    const voiceoverSrc = config.voiceover ? `${assetBase}/${config.voiceover}` : undefined;
    const bgmSrc = config.bgm ? `${assetBase}/${config.bgm}` : undefined;

    let durationInFrames =
      config.durationInFrames ??
      (config.durationSec ? Math.max(1, Math.ceil(config.durationSec * config.fps)) : config.fps * 30);

    if (voiceoverSrc) {
      try {
        const audioSec = await getAudioDurationInSeconds(staticFile(voiceoverSrc));
        if (Number.isFinite(audioSec) && audioSec > 0) {
          durationInFrames = Math.max(1, Math.ceil(audioSec * config.fps));
        }
      } catch {
        // Keep config duration fallback if voiceover is missing or unreadable
      }
    }

    return {
      width: config.width,
      height: config.height,
      fps: config.fps,
      durationInFrames,
      props: {
        ...props,
        project: entry.project,
        video: entry.video,
        config,
        voiceoverSrc,
        bgmSrc,
      },
    };
  };
}

function groupByChannelAndProject(entries: readonly RegistryEntry[]) {
  const channels = new Map<string, Map<string, RegistryEntry[]>>();
  for (const entry of entries) {
    let projects = channels.get(entry.channelLabel);
    if (!projects) {
      projects = new Map<string, RegistryEntry[]>();
      channels.set(entry.channelLabel, projects);
    }
    let list = projects.get(entry.projectLabel);
    if (!list) {
      list = [];
      projects.set(entry.projectLabel, list);
    }
    list.push(entry);
  }
  return channels;
}

export const RemotionRoot: React.FC = () => {
  const grouped = groupByChannelAndProject(PROJECT_REGISTRY);

  return (
    <>
      {Array.from(grouped.entries()).map(([channelLabel, projects]) => (
        <Folder key={channelLabel} name={channelLabel}>
          {Array.from(projects.entries()).map(([projectLabel, entries]) => (
            <Folder key={`${channelLabel}/${projectLabel}`} name={projectLabel}>
              {entries.map((entry) => {
                const { config, assetBase } = entry;
                const defaultDuration =
                  config.durationInFrames ??
                  (config.durationSec
                    ? Math.max(1, Math.ceil(config.durationSec * config.fps))
                    : config.fps * 30);

                return (
                  <Composition
                    key={config.id}
                    id={config.id}
                    component={entry.component}
                    fps={config.fps}
                    width={config.width}
                    height={config.height}
                    durationInFrames={defaultDuration}
                    defaultProps={{
                      project: entry.project,
                      video: entry.video,
                      config,
                      voiceoverSrc: config.voiceover ? `${assetBase}/${config.voiceover}` : undefined,
                      bgmSrc: config.bgm ? `${assetBase}/${config.bgm}` : undefined,
                    }}
                    calculateMetadata={
                      entry.calculateMetadata ?? createFallbackCalculateMetadata(entry)
                    }
                  />
                );
              })}
            </Folder>
          ))}
        </Folder>
      ))}
    </>
  );
};
