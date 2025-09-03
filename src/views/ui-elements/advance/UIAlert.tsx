// material-ui
import Alert from '@mui/material/Alert';
import AlertTitle from '@mui/material/AlertTitle';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';

// project imports
import SubCard from 'ui-component/cards/SubCard';
import MainCard from 'ui-component/cards/MainCard';
import SecondaryAction from 'ui-component/cards/CardSecondaryAction';
import { gridSpacing } from 'store/constant';

// assets
import CloseIcon from '@mui/icons-material/Close';

// ===============================|| UI ALERT ||=============================== //

export default function UIAlert() {
  return (
    <MainCard title="Alert" secondary={<SecondaryAction link="https://next.material-ui.com/components/alert/" />}>
      <Grid container spacing={gridSpacing}>
        <Grid size={12}>
          <SubCard title="Básico">
            <Grid container spacing={2}>
              <Grid size={12}>
                <Alert icon={false} severity="error">
                  Este é um alerta de erro!
                </Alert>
              </Grid>
              <Grid size={12}>
                <Alert icon={false} severity="warning">
                  Este é um alerta de advertência!
                </Alert>
              </Grid>
              <Grid size={12}>
                <Alert icon={false} severity="success" sx={{ color: 'success.dark' }}>
                  Este é um alerta de sucesso!
                </Alert>
              </Grid>
              <Grid size={12}>
                <Alert icon={false} severity="info" sx={{ color: 'primary.main' }}>
                  Este é o alerta primário!
                </Alert>
              </Grid>
            </Grid>
          </SubCard>
        </Grid>
        <Grid size={12}>
          <SubCard title="Alerta de Descrição">
            <Grid container direction="column" spacing={2}>
              <Grid size={12}>
                <Alert severity="error" icon={false}>
                  <AlertTitle>Erro</AlertTitle>
                  Este é um alerta de erro — <strong>check it out!</strong>
                </Alert>
              </Grid>
              <Grid size={12}>
                <Alert severity="warning" icon={false}>
                  <AlertTitle>Alerta</AlertTitle>
                  Este é um alerta de advertência — <strong>check it out!</strong>
                </Alert>
              </Grid>
              <Grid size={12}>
                <Alert severity="info" icon={false}>
                  <AlertTitle>Informação</AlertTitle>
                  Este é um alerta de informação — <strong>check it out!</strong>
                </Alert>
              </Grid>
              <Grid size={12}>
                <Alert severity="success" icon={false}>
                  <AlertTitle>Sucesso</AlertTitle>
                  Este é um alerta de sucesso — <strong>check it out!</strong>
                </Alert>
              </Grid>
            </Grid>
          </SubCard>
        </Grid>
        <Grid size={12}>
          <SubCard title="Alert with Action">
            <Grid container spacing={2}>
              <Grid size={12}>
                <Alert
                  severity="error"
                  icon={false}
                  sx={{ color: 'error.main' }}
                  action={
                    <>
                      <Button color="inherit" size="small">
                        DESFAZER
                      </Button>
                      <IconButton size="small" aria-label="close" color="inherit">
                        <CloseIcon fontSize="small" />
                      </IconButton>
                    </>
                  }
                >
                  Este é um alerta de erro!
                </Alert>
              </Grid>
              <Grid size={12}>
                <Alert
                  severity="warning"
                  icon={false}
                  action={
                    <>
                      <Button color="inherit" size="small">
                        DESFAZER
                      </Button>
                      <IconButton size="small" aria-label="close" color="inherit">
                        <CloseIcon fontSize="small" />
                      </IconButton>
                    </>
                  }
                >
                  Este é um alerta de advertência!
                </Alert>
              </Grid>
              <Grid size={12}>
                <Alert
                  severity="success"
                  icon={false}
                  sx={{ color: 'success.dark' }}
                  action={
                    <>
                      <Button color="inherit" size="small">
                        DESFAZER
                      </Button>
                      <IconButton size="small" aria-label="close" color="inherit">
                        <CloseIcon fontSize="small" />
                      </IconButton>
                    </>
                  }
                >
                  Este é um alerta de sucesso!
                </Alert>
              </Grid>
              <Grid size={12}>
                <Alert
                  severity="info"
                  icon={false}
                  sx={{ color: 'primary.main' }}
                  action={
                    <>
                      <Button color="inherit" size="small">
                        DESFAZER
                      </Button>
                      <IconButton size="small" aria-label="close" color="inherit">
                        <CloseIcon fontSize="small" />
                      </IconButton>
                    </>
                  }
                >
                  Este é o alerta primário!
                </Alert>
              </Grid>
            </Grid>
          </SubCard>
        </Grid>
        <Grid size={12}>
          <SubCard title="Alert with Icon">
            <Grid container spacing={2}>
              <Grid size={12}>
                <Alert severity="error" sx={{ color: 'error.main' }}>
                  Este é um alerta de erro!
                </Alert>
              </Grid>
              <Grid size={12}>
                <Alert severity="warning">Este é um alerta de advertência!</Alert>
              </Grid>
              <Grid size={12}>
                <Alert severity="success" sx={{ color: 'success.dark' }}>
                  Este é um alerta de sucesso!
                </Alert>
              </Grid>
              <Grid size={12}>
                <Alert severity="info" sx={{ color: 'primary.main' }}>
                  Este é o alerta primário!
                </Alert>
              </Grid>
            </Grid>
          </SubCard>
        </Grid>
        <Grid size={12}>
          <SubCard title="Outline Alert">
            <Grid container direction="column" spacing={2}>
              <Grid size={12}>
                <Alert variant="outlined" severity="error" sx={{ borderColor: 'error.main' }}>
                  Este é um alerta de erro — confira!
                </Alert>
              </Grid>
              <Grid size={12}>
                <Alert variant="outlined" severity="warning" sx={{ borderColor: 'warning.dark' }}>
                  Este é um alerta de advertência — confira!
                </Alert>
              </Grid>
              <Grid size={12}>
                <Alert variant="outlined" severity="info" sx={{ borderColor: 'primary.main' }}>
                  Este é um alerta de informação — confira!
                </Alert>
              </Grid>
              <Grid size={12}>
                <Alert variant="outlined" severity="success" sx={{ borderColor: 'success.dark', color: 'success.dark' }}>
                  Este é um alerta de sucesso — confira!
                </Alert>
              </Grid>
            </Grid>
          </SubCard>
        </Grid>
        <Grid size={12}>
          <SubCard title="Filled Alert">
            <Grid container direction="column" spacing={2}>
              <Grid size={12}>
                <Alert variant="filled" severity="error">
                  Este é um alerta de erro — confira!
                </Alert>
              </Grid>
              <Grid size={12}>
                <Alert variant="filled" severity="warning" sx={{ color: 'grey.800', bgcolor: 'warning.dark' }}>
                  Este é um alerta de advertência — confira!
                </Alert>
              </Grid>
              <Grid size={12}>
                <Alert variant="filled" severity="info">
                  Este é um alerta de informação — confira!
                </Alert>
              </Grid>
              <Grid size={12}>
                <Alert variant="filled" severity="success" sx={{ bgcolor: 'success.dark' }}>
                  Este é um alerta de sucesso — confira!
                </Alert>
              </Grid>
            </Grid>
          </SubCard>
        </Grid>
      </Grid>
    </MainCard>
  );
}
