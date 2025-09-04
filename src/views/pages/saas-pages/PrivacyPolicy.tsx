// material-ui
import { useTheme } from '@mui/material/styles';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import Box from '@mui/material/Box';

// project imports
import MainCard from 'ui-component/cards/MainCard';
import { gridSpacing } from 'store/constant';

// assets
import headerBackground from 'assets/images/landing/bg-header.jpg';

// ============================|| SAAS PAGES - PRIVCY POLICY ||============================ //

export default function PrivacyPolicy() {
  const theme = useTheme();

  return (
    <Box
      sx={{
        backgroundImage: `url(${headerBackground})`,
        backgroundSize: '100% 600px',
        backgroundAttachment: 'fixed',
        backgroundRepeat: 'no-repeat',
        textAlign: 'center'
      }}
    >
      <Container>
        <Grid container spacing={gridSpacing} sx={{ justifyContent: 'center' }}>
          <Grid sx={{ mt: { md: 12.5, xs: 2.5 }, mb: { md: 8, xs: 2.5 } }} size={{ sm: 10, md: 7 }}>
            <Grid container spacing={gridSpacing}>
              <Grid size={12}>
                <Typography
                  variant="h1"
                  color="white"
                  sx={{
                    fontSize: { xs: '1.8125rem', md: '3.5rem' },
                    fontWeight: 900,
                    lineHeight: 1.4,
                    mt: { xs: 10, md: 'auto' }
                  }}
                >
                  Privacy Policy
                </Typography>
              </Grid>
              <Grid size={12}>
                <Typography
                  variant="h4"
                  sx={{ fontWeight: 400, lineHeight: 1.4, my: { xs: 0, md: 'auto' }, mx: { xs: 12.5, md: 'auto' } }}
                  color="white"
                >
                  Última atualização em 18 de setembro de 2025
                </Typography>
              </Grid>
            </Grid>
          </Grid>
          <Grid size={12}>
            <MainCard elevation={4} border={false} boxShadow shadow={theme.shadows[4]} sx={{ mb: 3 }}>
              <Stack spacing={2} sx={{ textAlign: 'left' }}>
                <Typography>
                  This Privacy Policy governs the manner in which Demos: A Network for Ideas and Action, Ltd. (“Demos”, “Us” or “We”)
                  collects, uses, maintains, and discloses information collected from users (“Users” or “You”) of its website located at{' '}
                  <Link href="#" underline="none">
                    www.demos.org
                  </Link>{' '}
                  (the “Website”).
                </Typography>
                <Typography variant="h3">Os tipos de informações que as demonstrações coletam</Typography>
                <ul>
                  <li>
                    <Typography variant="h5">Informações pessoais não identificáveis</Typography>
                  </li>
                </ul>
                <Typography>
                  A Demos pode coletar informações não pessoalmente identificáveis ​​sobre você sempre que você visitar o Site. Essas informações podem incluir o endereço de Protocolo de Internet (IP) do computador que você utilizou, o tipo de navegador e sistema operacional utilizado, a data e a hora da sua visita ao Site, o endereço de Internet do site a partir do qual você acessou o Site e quais páginas você visualizou no Site.
                </Typography>
                <ul>
                  <li>
                    <Typography variant="h5">Web browser cookies</Typography>
                  </li>
                </ul>
                <Typography>
                  As demonstrações podem utilizar "cookies" para melhorar a sua experiência com o Website. Um cookie é um pequeno ficheiro de texto que é armazenado no seu computador para que o Website o possa reconhecer e monitorizar as suas preferências. A utilização de cookies ajuda a medir estatísticas agregadas da web, como a recolha do número de Utilizadores do Website, o número de Utilizadores recorrentes e as páginas web mais populares, para fornecer conteúdo relevante a um Utilizador enquanto este navega na Internet e para outros fins. Pode optar por configurar o seu navegador para recusar cookies ou para o alertar quando estes estiverem a ser enviados. Se o fizer, no entanto, algumas partes do Website poderão não funcionar corretamente.
                </Typography>
                <Typography variant="h3">Personally identifiable information</Typography>
                <Typography>
                  DDemos, on its own and through select third party vendors, collects personally identifiable information, such as names,
                  email addresses, mailing addresses and credit card information, from Users when they voluntarily provide such information
                  to us, including, for example, when a User signs up to join our email list, purchases tickets to an event, completes the
                  contact form, responds to a job posting, or donates money via the Website. Complete credit card information, however, is
                  not stored.
                </Typography>
                <Typography variant="h3">How Demos Uses the Information that it Collects</Typography>
                <Typography>
                  Demos uses Users’ personal information to better understand how Users use the Website so that we can improve the Website
                  and its offerings. Demos also uses Users’ personal information for the purpose for which the Users provided the
                  information, in other words, for example, to add you to our email list, to process your request for tickets to an event,
                  to respond to your inquiry, to consider you for a job, or to process your donation. If you affirmatively opt-in to our
                  email list, we will add you to our list. If at any time you wish to stop receiving emails from us, please follow the
                  unsubscribe instructions at the bottom of any email Demos sends you.
                </Typography>
                <Typography variant="h3">How Demos Protects User Information</Typography>
                <Typography>
                  Demos adopts appropriate data collection, storage, and processing practices and security measures to help protect against
                  unauthorized access, alteration, disclosure or destruction of your personal information, but Demos cannot guarantee that
                  your information is 100% secure. Your credit card information is not stored by Demos.
                </Typography>
                <Typography variant="h3">Sharing Personal Information</Typography>
                <Typography>
                  We use third party service providers, including, for example, Mailchimp, Rallybound, EventBrite and HiringThing, to help
                  us operate the Website and administer activities on our behalf, such as collecting donations online and registering Users
                  for events. These third party vendors may have access to User information, which becomes subject to their individual
                  privacy policies. In addition, Demos AÇÕES personal information about Users with Demos Action, our sister organization.
                  Demos may also share personal information with other like-minded organizations. In addition, Demos will share personally
                  identifiable information about Users when required to do so by law, or in the good faith belief that such action is
                  necessary to comply with state and federal laws or to respond to a court order, subpoena, or search warrant. Demos will
                  also share personally identifiable information if it believes it is necessary to protect the rights, property, and safety
                  of Demos or others.
                </Typography>
                <Typography>
                  Demos may also share personally identifiable information in connection with, or during negotiations of, any merger, sale
                  of company assets, financing or acquisition of all or a portion of its business to another company. Moreover, Demos may
                  share personally identifiable information about a User upon obtaining the User’s consent.
                </Typography>
                <Typography>
                  Demos may share generic aggregated demographic information not linked to any personally identifiable information regarding
                  Users with third parties.
                </Typography>
                <Typography variant="h3">Sharing Personal Information</Typography>
                <Typography>
                  We use third party service providers, including, for example, Mailchimp, Rallybound, EventBrite and HiringThing, to help
                  us operate the Website and administer activities on our behalf, such as collecting donations online and registering Users
                  for events. These third party vendors may have access to User information, which becomes subject to their individual
                  privacy policies. In addition, Demos AÇÕES personal information about Users with Demos Action, our sister organization.
                  Demos may also share personal information with other like-minded organizations. In addition, Demos will share personally
                  identifiable information about Users when required to do so by law, or in the good faith belief that such action is
                  necessary to comply with state and federal laws or to respond to a court order, subpoena, or search warrant. Demos will
                  also share personally identifiable information if it believes it is necessary to protect the rights, property, and safety
                  of Demos or others.
                </Typography>
                <Typography variant="h3">Contacting Demos</Typography>
                <Typography>
                  If you have any questions about this Privacy Policy or anything relating to the Website, please contact Demos at{' '}
                  <Link href="#" underline="none">
                    info@demos.org.
                  </Link>{' '}
                </Typography>
                <Typography variant="h4">February 18, 2022</Typography>
              </Stack>
            </MainCard>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
