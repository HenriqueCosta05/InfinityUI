import type { ReactElement } from 'react';
import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { ThemeProvider } from '@mui/material/styles';
import { I18nextProvider } from 'react-i18next';
import { configureStore } from '@reduxjs/toolkit';
import { api } from '@/services/api';
import i18n from '@/internationalization/i18n';
import { buildTheme } from '@/theme/buildTheme';
import { TokensSchema } from '@/theme/tokens.schema';
import darkTokensJson from '../../public/themes/dark.json';

const theme = buildTheme(TokensSchema.parse(darkTokensJson));

function createTestStore() {
  return configureStore({
    reducer: { [api.reducerPath]: api.reducer },
    middleware: (getDefault) => getDefault().concat(api.middleware),
  });
}

export function renderWithProviders(ui: ReactElement) {
  const store = createTestStore();
  return {
    store,
    ...render(
      <Provider store={store}>
        <I18nextProvider i18n={i18n}>
          <ThemeProvider theme={theme}>{ui}</ThemeProvider>
        </I18nextProvider>
      </Provider>,
    ),
  };
}
