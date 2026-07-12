import { createTheme, type Theme } from '@mui/material/styles';
import { components } from './components';
import type { ThemeTokens } from './tokens.schema';

export function buildTheme(tokens: ThemeTokens): Theme {
  return createTheme({
    ...tokens,
    components,
  });
}
