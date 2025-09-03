// material-ui
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';

// project imports
import chartData from '../../chart-data';
import { ThemeMode } from 'config';
import MainCard from 'ui-component/cards/MainCard';
import SubCard from 'ui-component/cards/SubCard';
import SeoChartCard from 'ui-component/cards/SeoChartCard';
import useConfig from 'hooks/useConfig';

const chartsData = [
  { data: chartData.InvoiceChartCardData1, value: '1.000,00', title: 'Total da Fatura' },
  { data: chartData.InvoiceChartCardData2, value: '500,00', title: 'Pago' },
  { data: chartData.InvoiceChartCardData3, value: '400,00', title: 'Pendente' },
  { data: chartData.InvoiceChartCardData4, value: '100,00', title: 'Atrasado' }
];

// ==============================|| PAYMENT LIST - OVERVIEW ||============================== //

export default function Overview() {
  const { mode } = useConfig();

  return (
    <MainCard>
      <Grid container spacing={2.5} sx={{ alignItems: 'center' }}>
        <Grid size={12}>
          <Typography variant="h4">Visão Geral</Typography>
        </Grid>
        {chartsData.map((data, index) => (
          <Grid key={index} size={{ xs: 12, sm: 6, md: 3 }}>
            <SubCard
              content={false}
              sx={{
                '& .apexcharts-tooltip-series-group': {
                  bgcolor: mode === ThemeMode.DARK ? 'background.default' : 'background.paper'
                }
              }}
            >
              <SeoChartCard type={1} chartData={data.data} value={data.value} title={data.title} />
            </SubCard>
          </Grid>
        ))}
      </Grid>
    </MainCard>
  );
}
