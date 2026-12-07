import { Outlet } from 'react-router';

export function AppLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 dark:bg-slate-950">
      <main className="flex-1">
        <div className="mx-auto max-w-screen-lg p-4 sm:p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
