import React from 'react';
import { MigrationScene, type MigrationBeat } from '../../pc-circuit-breaker/long-en/MigrationScene';
import { MigrationScene01Hook } from './MigrationScene01Hook';
import { MigrationScene02Setup } from './MigrationScene02Setup';
import { MigrationScene03RollingBreak } from './MigrationScene03RollingBreak';
import { MigrationScene04ApiContract } from './MigrationScene04ApiContract';
import { MigrationScene05ExpandLock } from './MigrationScene05ExpandLock';
import { MigrationScene06DualWriteWriters } from './MigrationScene06DualWriteWriters';
import { MigrationScene07BackfillReconcile } from './MigrationScene07BackfillReconcile';
import { MigrationScene08CanaryRollback } from './MigrationScene08CanaryRollback';
import { MigrationScene09ContractWindow } from './MigrationScene09ContractWindow';
import { MigrationScene10WholeDbCdc } from './MigrationScene10WholeDbCdc';
import { MigrationScene11InterviewAnswer } from './MigrationScene11InterviewAnswer';

const MIGRATION_SCENE_MAP: Record<string, React.FC> = {
  'migration-01-hook': MigrationScene01Hook,
  'migration-02-setup': MigrationScene02Setup,
  'migration-03-rolling': MigrationScene03RollingBreak,
  'migration-04-api-contract': MigrationScene04ApiContract,
  'migration-05-expand-lock': MigrationScene05ExpandLock,
  'migration-06-dual-write': MigrationScene06DualWriteWriters,
  'migration-07-backfill': MigrationScene07BackfillReconcile,
  'migration-08-canary-read': MigrationScene08CanaryRollback,
  'migration-09-contract': MigrationScene09ContractWindow,
  'migration-10-whole-db-cdc': MigrationScene10WholeDbCdc,
  'migration-11-answer': MigrationScene11InterviewAnswer,
};

export const renderMigrationScene = (
  sceneId: string,
  beat: MigrationBeat
): React.ReactNode => {
  const Scene = MIGRATION_SCENE_MAP[sceneId];
  if (Scene) {
    return <Scene />;
  }
  return <MigrationScene beat={beat} />;
};
