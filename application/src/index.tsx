import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import App from "./App";
import { loadTheme } from "@/theme/loadTheme";
import { store } from "@/store/store";
import "@/internationalization/i18n";

async function bootstrap() {
  const rootEl = document.getElementById("root");
  if (!rootEl) return;

  const theme = await loadTheme("dark");
  const root = ReactDOM.createRoot(rootEl);
  root.render(
    <React.StrictMode>
      <Provider store={store}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <App />
        </ThemeProvider>
      </Provider>
    </React.StrictMode>,
  );
}

void bootstrap();
