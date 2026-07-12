import { screen } from '@testing-library/react';
import { renderWithProviders } from '@/test/renderWithProviders';
import App from './App';

it('renders the app title', () => {
  renderWithProviders(<App />);
  expect(screen.getByRole('heading', { name: /infinite ui/i })).toBeVisible();
});
