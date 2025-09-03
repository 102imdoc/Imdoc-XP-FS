// material-ui
import Button from '@mui/material/Button';
import CardMedia from '@mui/material/CardMedia';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

// assets
import { IconCircleCheck } from '@tabler/icons-react';
import DownloadIcon from '@mui/icons-material/Download';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';

import LayerLeft from 'assets/images/landing/customization-left.png';
import LayerRight from 'assets/images/landing/customization-right.png';

// ==============================|| LANDING - CUSTOMIZE ||============================== //

export default function CustomizeSection() {
  const listSX = {
    display: 'flex',
    gap: '0.7rem',
    padding: '10px 0',
    fontSize: '1rem',
    color: 'grey.900',
    svg: { color: 'secondary.main', minWidth: 20 }
  };

  return (
    <Container sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <Grid container spacing={{ xs: 1.5, sm: 2.5, md: 3, lg: 5 }} sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
        <Grid sx={{ img: { width: '100%' } }} size={{ xs: 12, md: 6 }}>
          <Stack sx={{ width: '75%', mb: 5, mx: 'auto' }}>
            <CardMedia component="img" image={LayerLeft} alt="Layer" />
          </Stack>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Grid container spacing={2.5}>
            <Grid size={12}>
              <Typography variant="h5" sx={{ fontSize: { xs: '1.5rem', sm: '2.125rem' }, mb: 2 }}>
                Experiência Fácil Para os Usuários
              </Typography>
              <Typography
                variant="subtitle2"
                sx={{
                  color: 'text.primary',
                  fontSize: '1rem',
                  zIndex: '99',
                  width: { xs: '100%', sm: '100%', md: 'calc(100% - 20%)' }
                }}
              >
                A Imdoc XP facilitou o uso do produto para empresas de qualquer nível de habilidade.
              </Typography>
            </Grid>
            <Grid size={12}>
              <Typography sx={listSX}>
                <IconCircleCheck size={20} />Uma estrutura de pastas simples e direta.
              </Typography>
              <Typography sx={listSX}>
                <IconCircleCheck size={20} />Código organizado de maneira clara e lógica.
              </Typography>
              <Typography sx={listSX}>
                <IconCircleCheck size={20} />Configurar tipografia e esquemas de cores é fácil e sem esforço.              </Typography>
              <Typography sx={listSX}>
                <IconCircleCheck size={20} />Várias opções de layout que podem ser facilmente ajustadas.              </Typography>
              <Typography sx={listSX}>
                <IconCircleCheck size={20} />Um tema que pode ser facilmente configurado em uma única página.
              </Typography>
            </Grid>
          </Grid>
        </Grid>
        <Grid size={12}>
          <Grid container spacing={2.5} direction={{ xs: 'column-reverse', md: 'row' }}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Grid container spacing={2.5}>
                <Grid size={12}>
                  <Typography variant="h5" sx={{ fontSize: { xs: '1.5rem', sm: '2.125rem' }, mb: 2 }}>
                    Imdoc Design System
                  </Typography>
                  <Typography
                    variant="subtitle2"
                    sx={{ color: 'text.primary', fontSize: '1rem', zIndex: '99', width: { xs: '100%', md: 'calc(100% - 20%)' } }}
                  >
                    Simplificando o processo de desenvolvimento e economizando tempo e esforço na fase inicial de design.
                  </Typography>
                </Grid>
                <Grid size={12}>
                  <Typography sx={listSX}>
                    <IconCircleCheck size={20} />
                    Kit profissional para Gestores
                  </Typography>
                  <Typography sx={listSX}>
                    <IconCircleCheck size={20} />
                    Páginas devidamente organizadas
                  </Typography>
                  <Typography sx={listSX}>
                    <IconCircleCheck size={20} />
                    Dark/Light Design
                  </Typography>
                  <Typography sx={listSX}>
                    <IconCircleCheck size={20} />
                    *Arquivo Imdox incluído apenas nas Licenças Plus e Extended.
                  </Typography>
                  <Typography sx={listSX}>
                    <IconCircleCheck size={20} />Um tema que pode ser facilmente configurado em uma única página.
                  </Typography>
                  <Stack direction="row" sx={{ gap: 1.5 }}>
                    <Button
                      startIcon={<ShoppingCartIcon />}
                      sx={{ boxShadow: 'none', my: 4 }}
                      variant="contained"
                      component={Link}
                      href="https://imdocbrasil.com.br/"
                      target="_blank"
                    >
                      Contratar Imdoc XP
                    </Button>
                    <Button
                      startIcon={<DownloadIcon />}
                      sx={{ boxShadow: 'none', my: 4 }}
                      variant="outlined"
                      component={Link}
                      href="https://imdocbrasil.com.br/"
                      target="_blank"
                    >
                      Free Figma
                    </Button>
                  </Stack>
                </Grid>
              </Grid>
            </Grid>
            <Grid sx={{ img: { width: '100%' } }} size={{ xs: 12, md: 6 }}>
              <Stack sx={{ width: '70%', mx: 'auto' }}>
                <CardMedia component="img" image={LayerRight} alt="Layer" />
              </Stack>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </Container>
  );
}
