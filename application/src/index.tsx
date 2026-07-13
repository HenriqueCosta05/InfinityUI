import React, { Profiler, type ProfilerOnRenderCallback } from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import App from "./App";
import { PerfHud } from "@/features/perfHud/PerfHud";
import { usePerfHudStore } from "@/store/perfHudStore";
import { store } from "@/store/store";
import { loadTheme } from "@/theme/loadTheme";
import "@/internationalization/i18n";

const handleProfilerRender: ProfilerOnRenderCallback = (
  _id,
  _phase,
  actualDuration,
) => {
  usePerfHudStore.getState().recordCommit(actualDuration);
};

async function bootstrap() {
  const rootEl = document.getElementById("root");
  if (!rootEl) return;

  const theme = await loadTheme("dark");
  const root = ReactDOM.createRoot(rootEl);
  const app = import.meta.env.DEV ? (
    <Profiler id="app" onRender={handleProfilerRender}>
      <App />
    </Profiler>
  ) : (
    <App />
  );

  root.render(
    <React.StrictMode>
      <Provider store={store}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          {app}
          {import.meta.env.DEV && <PerfHud />}
        </ThemeProvider>
      </Provider>
    </React.StrictMode>,
  );
}

void bootstrap();
