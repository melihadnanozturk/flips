import { describe, it, expect } from 'vitest';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { HealthStatus } from './HealthStatus';
import { http, HttpResponse } from 'msw';
import { server } from '@/test/setup';

function renderWithQuery(component: React.ReactNode) {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
    },
  });
  return render(
    <QueryClientProvider client={queryClient}>{component}</QueryClientProvider>,
  );
}

describe('HealthStatus', () => {
  it('shows loading then success with up values', async () => {
    server.use(
      http.get('/api/health', () =>
        HttpResponse.json({ status: 'ok', database: 'up' }),
      ),
    );

    renderWithQuery(<HealthStatus />);
    expect(screen.getByText('Checking…')).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText('Status')).toBeInTheDocument();
      expect(screen.getByText('ok')).toBeInTheDocument();
      expect(screen.getByText('up')).toBeInTheDocument();
    });
  });

  it('shows error state when API returns 503', async () => {
    server.use(
      http.get('/api/health', () =>
        HttpResponse.json(
          { error: { code: 'DB_DOWN', message: 'Database is down' } },
          { status: 503 },
        ),
      ),
    );

    renderWithQuery(<HealthStatus />);

    await waitFor(() => {
      expect(screen.getByText('Error')).toBeInTheDocument();
      expect(screen.getByText('Database is down')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /try again/i })).toBeInTheDocument();
    });
  });

  it('allows user to retry on error', async () => {
    let attempt = 0;

    server.use(
      http.get('/api/health', () => {
        attempt++;
        if (attempt === 1) {
          return HttpResponse.json(
            { error: { code: 'DB_DOWN', message: 'Database is down' } },
            { status: 503 },
          );
        }
        return HttpResponse.json({ status: 'ok', database: 'up' });
      }),
    );

    renderWithQuery(<HealthStatus />);

    await waitFor(() => {
      expect(screen.getByText('Error')).toBeInTheDocument();
    });

    const button = screen.getByRole('button', { name: /try again/i });
    fireEvent.click(button);

    await waitFor(() => {
      expect(screen.getByText('Status')).toBeInTheDocument();
      expect(screen.getByText('ok')).toBeInTheDocument();
    });
  });
});
