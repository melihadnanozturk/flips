import { useHealth } from '../api/use-health';
import { Button } from '@/shared/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';

export function HealthStatus() {
  const { data, isLoading, error, refetch } = useHealth();

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Checking…</CardTitle>
        </CardHeader>
      </Card>
    );
  }

  if (error) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Error</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {error instanceof Error ? error.message : 'An error occurred'}
          </p>
          <Button onClick={() => refetch()}>Try again</Button>
        </CardContent>
      </Card>
    );
  }

  if (!data) {
    return null;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Status</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <div>
          <span className="text-sm font-medium">App:</span>{' '}
          <span className="text-sm">{data.status}</span>
        </div>
        <div>
          <span className="text-sm font-medium">Database:</span>{' '}
          <span className="text-sm">{data.database}</span>
        </div>
      </CardContent>
    </Card>
  );
}
