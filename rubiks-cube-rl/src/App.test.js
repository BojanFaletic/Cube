import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Rubik\'s Cube RL title', () => {
  render(<App />);
  const titleElement = screen.getByText(/Rubik's Cube RL/i);
  expect(titleElement).toBeInTheDocument();
});
