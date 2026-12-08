import { Box, Button, Stack, Typography } from '@mui/material';
import { isRouteErrorResponse, Link, useRouteError } from 'react-router-dom';

// ==============================|| NOT FOUND / ROUTE ERROR PAGE ||============================== //

const NotFoundPage = () => {
  const error = useRouteError();
  const isNotFound = !error || (isRouteErrorResponse(error) && error.status === 404);

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', p: 3 }}>
      <Stack spacing={2} alignItems="center" textAlign="center">
        <Typography variant="h1" color="primary">
          {isNotFound ? '404' : 'Hoppsan'}
        </Typography>
        <Typography variant="h3">{isNotFound ? 'Sidan kunde inte hittas' : 'Något gick fel'}</Typography>
        <Typography variant="body1" color="text.secondary">
          {isNotFound
            ? 'Sidan du letar efter finns inte eller har flyttats.'
            : 'Ett oväntat fel inträffade. Försök igen.'}
        </Typography>
        <Button component={Link} to="/" variant="contained" disableElevation>
          Till startsidan
        </Button>
      </Stack>
    </Box>
  );
};

export default NotFoundPage;
