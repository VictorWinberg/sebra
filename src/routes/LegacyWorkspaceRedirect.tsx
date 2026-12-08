import { Navigate, useLocation, useParams } from 'react-router-dom';

/**
 * Local mode has no workspaces, so old links like /demo/home/contacts are
 * redirected to the same page without the workspace prefix.
 */
const LegacyWorkspaceRedirect = () => {
  const { '*': rest = '' } = useParams();
  const { search, hash } = useLocation();
  return <Navigate to={{ pathname: `/${rest}`, search, hash }} replace />;
};

export default LegacyWorkspaceRedirect;
