// material-ui
import Button from '@mui/material/Button';
import CardActions from '@mui/material/CardActions';
import Divider from '@mui/material/Divider';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';

// project imports
import MainCard from 'ui-component/cards/MainCard';

// table data
function createData(name: string, designation: string, product: string, date?: string, badgeText?: string, badgeType?: string) {
  return { name, designation, product, date, badgeText, badgeType };
}

const rows = [
  createData('Depilação a Laser', 'esta Feminino - Pacote Completo', '7', 'R$79,46', 'R$556,22'),
  createData('Depilação a Laser', 'Axilas Feminino - Pacote Completo', '6', 'R$75,70', 'R$454,20'),
  createData('Depilação a Laser', 'Virilha Feminino - Pacote Completo', '16', 'R$92,14', 'R$1474,24'),
  createData('Depilação a Laser', 'Meia Perna Feminino - Pacote Completo', '16', 'R$92,14', 'R$1474,24'),
  createData('Depilação a Laser', 'Pernas Inteiras Feminino - Pacote Completo', '16', 'R$169,11', 'R$2705,76'),
  createData('Depilação a Laser', 'Buço Feminino - Pacote Completo', '6', 'R$75,70', 'R$454,20'),
  createData('Limpeza de Pele', 'Full Face', '1', 'R$180', 'R$180'),
  createData('Drenagem Linfática', 'Membros Inferiores', '1', 'R$98', 'R$98'),
  createData('Depilação a Laser', 'Faixa de Barba Masculino - Pacote Completo', '13', 'R$74,63', 'R$970,19')
];
// =========================|| DATA WIDGET - Vendas de Serviços CARD ||========================= //

export default function ApplicationSales() {
  return (
    <MainCard title="Vendas de Serviços" content={false}>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ pl: 3 }}>Serviços</TableCell>
              <TableCell align="right">Vendas</TableCell>
              <TableCell align="right">Preço Médio</TableCell>
              <TableCell align="right" sx={{ pr: 3 }}>
                Valot em Vendas
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row, index) => (
              <TableRow hover key={index}>
                <TableCell sx={{ pl: 3 }}>
                  <Typography variant="subtitle1">{row.name}</Typography>
                  <Typography variant="subtitle2">{row.designation}</Typography>
                </TableCell>
                <TableCell align="right">{row.product}</TableCell>
                <TableCell align="right">{row.date}</TableCell>
                <TableCell align="right" sx={{ pr: 3 }}>
                  <span>{row.badgeText}</span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Divider />
      <CardActions sx={{ justifyContent: 'flex-end' }}>
        <Button variant="text" size="small">
          Ver todos os projetos
        </Button>
      </CardActions>
    </MainCard>
  );
}
