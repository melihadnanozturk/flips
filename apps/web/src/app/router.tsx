import { createBrowserRouter } from 'react-router';
import { AppLayout } from './layout/AppLayout';
import { StatusPage } from '@/pages/StatusPage';

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      {
        path: '/',
        element: <StatusPage />,
      },
    ],
  },
]);
