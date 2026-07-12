import React from 'react';
import ReactDOM from 'react-dom/client';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import App from './App';
import { loadTheme } from '@/theme/loadTheme';

async function bootstrap() {
  const rootEl = document.getElementById('root');
  if (!rootEl) return;

  const theme = await loadTheme('dark');
  const root = ReactDOM.createRoot(rootEl);
  root.render(
    <React.StrictMode>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <App />
      </ThemeProvider>
    </React.StrictMode>,
  );
}

void bootstrap();
