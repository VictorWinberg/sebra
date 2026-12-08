// material-ui
import { Button, Card, CardActions, CardContent, Popover, Typography } from '@mui/material';
import RestartAltIcon from '@mui/icons-material/RestartAlt';

// third party
import { useQueryClient } from '@tanstack/react-query';
import PopupState, { bindPopover, bindTrigger } from 'material-ui-popup-state';

// project imports
import { reset } from '@/api/DummyDB';
import { useSnackbar } from '@/hooks/useSnackbar';
import { clearFilesFromIndexedDB } from '@/utils';

// ==============================|| RESET DEMO DATA ||============================== //

/** Local mode only: restores the seeded demo data stored in the browser */
const ResetDemoSection = () => {
  const queryClient = useQueryClient();
  const { showSnackbar } = useSnackbar();

  const handleReset = async () => {
    try {
      await reset();
      await clearFilesFromIndexedDB();
      await queryClient.invalidateQueries();
      showSnackbar('Demodatan har återställts');
    } catch {
      showSnackbar('Det gick inte att återställa demodatan', 'error');
    }
  };

  return (
    <PopupState variant="popover" popupId="reset-demo-popup">
      {(popupState) => (
        <>
          <Button variant="outlined" size="small" startIcon={<RestartAltIcon />} {...bindTrigger(popupState)}>
            Återställ demo
          </Button>
          <Popover
            {...bindPopover(popupState)}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            transformOrigin={{ vertical: 'top', horizontal: 'right' }}
          >
            <Card sx={{ maxWidth: 320 }}>
              <CardContent>
                <Typography variant="body1" gutterBottom>
                  Återställ demodatan?
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  All data sparas bara i din webbläsare. Dina ändringar och uppladdade dokument tas bort.
                </Typography>
              </CardContent>
              <CardActions>
                <Button fullWidth onClick={popupState.close} color="inherit" variant="outlined">
                  Avbryt
                </Button>
                <Button
                  fullWidth
                  onClick={() => [handleReset(), popupState.close()]}
                  variant="contained"
                  disableElevation
                >
                  Återställ
                </Button>
              </CardActions>
            </Card>
          </Popover>
        </>
      )}
    </PopupState>
  );
};

export default ResetDemoSection;
