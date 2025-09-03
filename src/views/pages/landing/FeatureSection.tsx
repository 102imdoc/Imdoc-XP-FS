// material-ui
import { useTheme } from '@mui/material/styles';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import CardMedia from '@mui/material/CardMedia';

// project imports
import FadeInWhenVisible from './Animation';
import { ThemeMode } from 'config';
import SubCard from 'ui-component/cards/SubCard';
import Avatar from 'ui-component/extended/Avatar';

// assets
import Offer1 from 'assets/images/landing/offer/offer-1.png';
import Offer2 from 'assets/images/landing/offer/offer-2.png';
import Offer3 from 'assets/images/landing/offer/offer-3.png';
import Offer4 from 'assets/images/landing/offer/offer-4.png';
import Offer5 from 'assets/images/landing/offer/offer-5.png';
import Offer6 from 'assets/images/landing/offer/offer-6.png';

interface OfferCardProps {
  title: string;
  caption: string;
  image: string;
}

function OfferCard({ title, caption, image }: OfferCardProps) {
  const theme = useTheme();
  const AvaterSx = { bgcolor: 'transparent', color: 'secondary.main', width: 56, height: 56 };

  return (
    <FadeInWhenVisible>
      <SubCard
        sx={{
          bgcolor: theme.palette.mode === ThemeMode.DARK ? 'dark.800' : 'grey.100',
          borderColor: 'divider',
          '&:hover': { boxShadow: 'none' },
          height: 1
        }}
      >
        <Stack spacing={4}>
          <Avatar variant="rounded" sx={AvaterSx}>
            <CardMedia component="img" src={image} alt="Beautiful User Interface" />
          </Avatar>
          <Stack spacing={2}>
            <Typography variant="h3" sx={{ fontWeight: 500 }}>
              {title}
            </Typography>
            <Typography variant="body2" sx={{ fontSize: '1rem' }}>
              {caption}
            </Typography>
          </Stack>
        </Stack>
      </SubCard>
    </FadeInWhenVisible>
  );
}

// =============================|| LANDING - FEATURE PAGE ||============================= //

export default function FeatureSection() {
  return (
    <Container>
      <Grid container spacing={7.5} sx={{ justifyContent: 'center' }}>
        <Grid sx={{ textAlign: 'center' }} size={{ xs: 12, md: 6 }}>
          <Grid container spacing={1.5}>
            <Grid size={12}>
              <Typography variant="h2" sx={{ fontSize: { xs: '1.5rem', sm: '2.125rem' } }}>
                Por que escolher o Imdoc?
              </Typography>
            </Grid>
            <Grid size={12}>
              <Typography variant="body2" sx={{ fontSize: '1rem' }}>
                Imdoc XP é uma escolha confiável para as necessidades do seu painel de administração, oferecendo uma ampla gama de recursos para gerenciar facilmente sua empresa              </Typography>
            </Grid>
          </Grid>
        </Grid>
        <Grid size={12}>
          <Grid container spacing={5} sx={{ justifyContent: 'center', '&> .MuiGrid-root > div': { height: '100%' } }}>
            <Grid size={{ md: 4, sm: 6 }}>
              <OfferCard
                title="Interface de usuário intuitiva"
                caption="Imdoc oferece uma interface de usuário intuitiva e fácil de usar, permitindo que os usuários naveguem e gerenciem suas tarefas com facilidade."
                image={Offer1}
              />
            </Grid>
            <Grid size={{ md: 4, sm: 6 }}>
              <OfferCard
                title="Economize tempo e esforço"
                caption="Com o Imdoc, você pode economiza tempo e esforço com painéis de administração personalizados, permitindo que você se concentre em outras áreas do seu negócio."
                image={Offer2}
              />
            </Grid>
            <Grid size={{ md: 4, sm: 6 }}>
              <OfferCard
                title="Fácil de personalizar"
                caption="O Imdoc é altamente personalizável, permitindo que você adapte o painel de administração às necessidades específicas do seu negócio."
                image={Offer3}
              />
            </Grid>
            <Grid size={{ md: 4, sm: 6 }}>
              <OfferCard
                title="Escalável e flexível"
                caption="Imdoc é escalável e flexível, permitindo que você adicione ou remova recursos conforme necessário para atender às necessidades em constante mudança do seu negócio."
                image={Offer4}
              />
            </Grid>
            <Grid size={{ md: 4, sm: 6 }}>
              <OfferCard
                title="Recursos abrangentes"
                caption="Imdoc oferece uma ampla gama de recursos, incluindo gerenciamento de usuários, análise de dados, relatórios e muito mais, para ajudar você a gerenciar seu negócio com eficiência."
                image={Offer5}
              />
            </Grid>
            <Grid size={{ md: 4, sm: 6 }}>
              <OfferCard
                title="Alto desempenho"
                caption="Imdoc XP é projetada para oferecer alto desempenho, garantindo que seu painel de administração funcione sem problemas, mesmo com grandes volumes de dados."
                image={Offer6}
              />
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </Container>
  );
}
