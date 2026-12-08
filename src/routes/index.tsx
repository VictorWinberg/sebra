import { createBrowserRouter, RouteObject } from 'react-router-dom';

// routes
import { BASE_URL, LOCAL_MODE } from '@/config';
import NotFoundPage from '@/features/errors/NotFoundPage';
import LegacyWorkspaceRedirect from './LegacyWorkspaceRedirect';
import MainRoutes from './MainRoutes';
import AuthenticationRoutes from './AuthenticationRoutes';

// ==============================|| ROUTING RENDER ||============================== //
const fallbackRoutes: RouteObject[] = [
  ...(LOCAL_MODE ? [{ path: 'demo/*', element: <LegacyWorkspaceRedirect /> }] : []),
  { path: '*', element: <NotFoundPage /> }
];

const routes: RouteObject[] = [MainRoutes, AuthenticationRoutes, ...fallbackRoutes].map((route) => ({
  errorElement: <NotFoundPage />,
  ...route
}));

const router = createBrowserRouter(routes, {
  basename: BASE_URL
});

export default router;
