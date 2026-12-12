import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import TaskList from './TaskList';
import { vi } from 'vitest';

vi.mock('./api', () => ({
  getTasks: vi.fn(() => Promise.resolve({ data: [] })),
  deleteTask: vi.fn(),
}));

test('renders Task List heading', async () => {
  render(
    <BrowserRouter>
      <TaskList />
    </BrowserRouter>
  );
  
  const heading = await screen.findByText(/Task List/i);
  expect(heading).toBeInTheDocument();
});