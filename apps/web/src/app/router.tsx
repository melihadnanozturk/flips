import { createBrowserRouter } from 'react-router';
import { AppLayout } from './layout/AppLayout';
import { HomePage } from '@/pages/HomePage';
import { StatusPage } from '@/pages/StatusPage';

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      {
        path: '/',
        element: <HomePage />,
      },
      {
        path: '/status',
        element: <StatusPage />,
      },
    ],
  },
]);
