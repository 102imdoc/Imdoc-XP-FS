// material-ui
import Grid from '@mui/material/Grid';
import LinearProgress from '@mui/material/LinearProgress';
import Typography from '@mui/material/Typography';

// project imports
import MainCard from 'ui-component/cards/MainCard';
import { gridSpacing } from 'store/constant';

// ===========================|| DATA WIDGET - TRAFFIC SOURCES ||=========================== //

export default function TrafficSources() {
  return (
    <MainCard title="Fontes de Tráfego">
      <Grid container spacing={gridSpacing}>
        <Grid size={12}>
          <Grid container spacing={1} sx={{ alignItems: 'center' }}>
            <Grid size={{ sm: 'grow' }}>
              <Typography variant="body2">Contato</Typography>
            </Grid>
            <Grid>
              <Typography variant="body2" align="right">
                80%
              </Typography>
            </Grid>
            <Grid size={12}>
              <LinearProgress variant="determinate" value={80} color="primary" aria-label='"traffic progress"' />
            </Grid>
          </Grid>
        </Grid>
        <Grid size={12}>
          <Grid container spacing={1} sx={{ alignItems: 'center' }}>
            <Grid size={{ sm: 'grow' }}>
              <Typography variant="body2">Instagram</Typography>
            </Grid>
            <Grid>
              <Typography variant="body2" align="right">
                50%
              </Typography>
            </Grid>
            <Grid size={12}>
              <LinearProgress variant="determinate" value={50} color="secondary" aria-label='"traffic progress"' />
            </Grid>
          </Grid>
        </Grid>
        <Grid size={12}>
          <Grid container spacing={1} sx={{ alignItems: 'center' }}>
            <Grid size={{ sm: 'grow' }}>
              <Typography variant="body2">Indicação</Typography>
            </Grid>
            <Grid>
              <Typography variant="body2" align="right">
                20%
              </Typography>
            </Grid>
            <Grid size={12}>
              <LinearProgress variant="determinate" value={20} color="primary" aria-label='"traffic progress"' />
            </Grid>
          </Grid>
        </Grid>
        <Grid size={12}>
          <Grid container spacing={1} sx={{ alignItems: 'center' }}>
            <Grid size={{ sm: 'grow' }}>
              <Typography variant="body2">Misto</Typography>
            </Grid>
            <Grid>
              <Typography variant="body2" align="right">
                58%
              </Typography>
            </Grid>
            <Grid size={12}>
              <LinearProgress variant="determinate" value={60} color="secondary" aria-label='"traffic progress"' />
            </Grid>
          </Grid>
        </Grid>
        <Grid size={12}>
          <Grid container spacing={1} sx={{ alignItems: 'center' }}>
            <Grid size={{ sm: 'grow' }}>
              <Typography variant="body2">Google</Typography>
            </Grid>
            <Grid>
              <Typography variant="body2" align="right">
                40%
              </Typography>
            </Grid>
            <Grid size={12}>
              <LinearProgress variant="determinate" value={40} color="primary" aria-label='"traffic progress"' />
            </Grid>
          </Grid>
        </Grid>
        <Grid size={12}>
          <Grid container spacing={1} sx={{ alignItems: 'center' }}>
            <Grid size={{ sm: 'grow' }}>
              <Typography variant="body2">Redes Sociais</Typography>
            </Grid>
            <Grid>
              <Typography variant="body2" align="right">
                90%
              </Typography>
            </Grid>
            <Grid size={12}>
              <LinearProgress variant="determinate" value={90} color="primary" aria-label='"traffic progress"' />
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </MainCard>
  );
}
