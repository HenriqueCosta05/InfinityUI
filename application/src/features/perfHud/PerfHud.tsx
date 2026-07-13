import { useEffect } from "react";
import SpeedIcon from "@mui/icons-material/Speed";
import Fab from "@mui/material/Fab";
import { PerfHudPanel, PerfHudRow } from "@/features/perfHud/PerfHud.style";
import { usePerfHudStore } from "@/store/perfHudStore";

export const PerfHud = () => {
  const visible = usePerfHudStore((state) => state.visible);
  const fps = usePerfHudStore((state) => state.fps);
  const commitCount = usePerfHudStore((state) => state.commitCount);
  const lastCommitMs = usePerfHudStore((state) => state.lastCommitMs);
  const toggleVisible = usePerfHudStore((state) => state.toggleVisible);
  const recordFps = usePerfHudStore((state) => state.recordFps);

  useEffect(() => {
    let frameCount = 0;
    let lastSampleTime = performance.now();
    let rafId: number;

    const tick = (now: number) => {
      frameCount += 1;
      const elapsed = now - lastSampleTime;
      if (elapsed >= 1000) {
        recordFps(Math.round((frameCount * 1000) / elapsed));
        frameCount = 0;
        lastSampleTime = now;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [recordFps]);

  return (
    <>
      <Fab
        size="small"
        aria-label="Toggle performance HUD"
        data-testid="perf-hud-toggle"
        onClick={toggleVisible}
        sx={{
          position: "fixed",
          bottom: 16,
          left: 16,
          zIndex: (theme) => theme.zIndex.tooltip,
        }}
      >
        <SpeedIcon fontSize="small" />
      </Fab>
      {visible && (
        <PerfHudPanel data-testid="perf-hud-panel">
          <PerfHudRow>FPS: {fps}</PerfHudRow>
          <PerfHudRow>Commits: {commitCount}</PerfHudRow>
          <PerfHudRow>Last commit: {lastCommitMs.toFixed(1)} ms</PerfHudRow>
        </PerfHudPanel>
      )}
    </>
  );
};
