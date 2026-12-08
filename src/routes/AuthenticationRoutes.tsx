import { lazy } from 'react';
import { Navigate } from 'react-router-dom';

// project imports
import { LOCAL_MODE } from '@/config';
import Loadable from '@/ui-component/Loadable';
import MinimalLayout from '@/layout/MinimalLayout';

// login option routing
const AuthLogin = Loadable(lazy(() => import('@/features/authentication/pages/Login')));
const AuthRegister = Loadable(lazy(() => import('@/features/authentication/pages/Register')));
const ModuleComponent = Loadable(lazy(() => import('@/features/modules/components/Module')));

// ==============================|| AUTHENTICATION ROUTING ||============================== //

const AuthenticationRoutes = {
  path: '/',
  element: <MinimalLayout />,
  children: [
    {
      path: '/login',
      // There is nothing to log in to without a backend
      element: LOCAL_MODE ? <Navigate to="/" replace /> : <AuthLogin />
    },
    {
      path: '/register',
      element: LOCAL_MODE ? <Navigate to="/" replace /> : <AuthRegister />
    },
    {
      path: '/module',
      element: <ModuleComponent />
    }
  ]
};

export default AuthenticationRoutes;
