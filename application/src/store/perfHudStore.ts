import { create } from "zustand";

export interface PerfHudState {
  visible: boolean;
  fps: number;
  commitCount: number;
  lastCommitMs: number;
  toggleVisible: () => void;
  recordFps: (fps: number) => void;
  recordCommit: (durationMs: number) => void;
}

export const usePerfHudStore = create<PerfHudState>((set) => ({
  visible: false,
  fps: 0,
  commitCount: 0,
  lastCommitMs: 0,
  toggleVisible: () => set((state) => ({ visible: !state.visible })),
  recordFps: (fps) => set({ fps }),
  recordCommit: (durationMs) =>
    set((state) => ({
      commitCount: state.commitCount + 1,
      lastCommitMs: durationMs,
    })),
}));
