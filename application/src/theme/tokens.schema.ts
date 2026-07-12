import { z } from 'zod';

export const TokensSchema = z.object({
  shape: z.object({ borderRadius: z.number() }),
  palette: z.object({
    mode: z.enum(['light', 'dark']),
    primary: z.object({ main: z.string() }),
    error: z.object({ main: z.string() }),
    success: z.object({ main: z.string() }),
    background: z.object({ default: z.string(), paper: z.string() }),
    text: z.object({ primary: z.string(), secondary: z.string() }),
  }),
  typography: z.object({
    fontFamily: z.string(),
    h1: z.object({ fontSize: z.string(), fontWeight: z.number() }),
    h2: z.object({ fontSize: z.string(), fontWeight: z.number() }),
    body1: z.object({ fontSize: z.string(), fontWeight: z.number() }),
  }),
  spacing: z.number(),
});

export type ThemeTokens = z.infer<typeof TokensSchema>;
