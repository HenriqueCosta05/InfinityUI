import { buildTheme } from './buildTheme';
import { TokensSchema } from './tokens.schema';

export async function loadTheme(name: string) {
  const res = await fetch(`/themes/${name}.json`);
  const tokens = TokensSchema.parse(await res.json());
  return buildTheme(tokens);
}
