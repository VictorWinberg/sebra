// material-ui
import { Link, Stack } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

// ==============================|| FOOTER - AUTHENTICATION 2 & 3 ||============================== //

const AuthFooter = () => (
  <Stack direction="row" justifyContent="space-between">
    <Link variant="subtitle2" component={RouterLink} to="/" underline="hover">
      Hem
    </Link>
    <Link variant="subtitle2" component={RouterLink} to="/" underline="hover">
      &copy; sebra CRM
    </Link>
  </Stack>
);

export default AuthFooter;
