import { createBrowserRouter, RouteObject } from 'react-router-dom';

// routes
import { BASE_URL } from '@/config';
import NotFoundPage from '@/features/errors/NotFoundPage';
import MainRoutes from './MainRoutes';
import AuthenticationRoutes from './AuthenticationRoutes';

// ==============================|| ROUTING RENDER ||============================== //
const routes: RouteObject[] = [MainRoutes, AuthenticationRoutes, { path: '*', element: <NotFoundPage /> }].map(
  (route) => ({
    errorElement: <NotFoundPage />,
    ...route
  })
);

const router = createBrowserRouter(routes, {
  basename: BASE_URL
});

export default router;
