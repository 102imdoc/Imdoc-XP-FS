import { Link } from 'react-router-dom';

// material-ui
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import FormControl from '@mui/material/FormControl';
import Grid from '@mui/material/Grid';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

// project imports
import MainCard from 'ui-component/cards/MainCard';
import AnimateButton from 'ui-component/extended/AnimateButton';
import { gridSpacing } from 'store/constant';

// ==============================|| ITEMS - ADD NEW ||============================== //

export default function AddItem() {
  return (
    <MainCard title="Adicionar Novo Item" sx={{ '& .MuiCardContent-root': { p: 0 } }}>
      <Box sx={{ p: 2.5 }}>
        <Grid container spacing={gridSpacing}>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <TextField fullWidth label="Nome" />
          </Grid>
          <Grid size={12}>
            <TextField fullWidth label="Descrição" multiline rows={2} />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <TextField fullWidth label="Quantidade" />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <TextField fullWidth label="Unidade" />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <TextField fullWidth label="Taxa" />
          </Grid>
        </Grid>
      </Box>
      <Divider />
      <Box sx={{ p: 2.5 }}>
        <Typography variant="h4" sx={{ pt: 0, pb: 2.5, px: 0, fontWeight: 500 }}>
          Informações de Venda
        </Typography>
        <Grid container spacing={gridSpacing}>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <TextField fullWidth label="Preço Unitário" />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <FormControl fullWidth>
              <InputLabel id="demo-simple-select-label">Moeda</InputLabel>
              <Select labelId="demo-simple-select-label" id="demo-simple-select" label="Currency" value={1}>
                <MenuItem value={1}>Real</MenuItem>
                <MenuItem value={2}>EURO</MenuItem>
                <MenuItem value={3}>USD</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <TextField fullWidth label="CESS%" />
          </Grid>
        </Grid>
      </Box>
      <Divider />
      <Box sx={{ p: 2.5 }}>
        <Typography variant="h4" sx={{ pt: 0, pb: 2.5, px: 0, fontWeight: 500 }}>
          Informações de Compra
        </Typography>
        <Grid container spacing={gridSpacing}>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <TextField fullWidth label="Unit Price" />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <FormControl fullWidth>
              <InputLabel id="demo-simple-select-label">Currency</InputLabel>
              <Select labelId="demo-simple-select-label" id="demo-simple-select" label="Currency" value={1}>
                <MenuItem value={1}>Real</MenuItem>
                <MenuItem value={2}>EURO</MenuItem>
                <MenuItem value={3}>USD</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <TextField fullWidth label="CESS%" />
          </Grid>
        </Grid>
      </Box>
      <Stack spacing={1.5} direction="row" sx={{ justifyContent: 'end', px: 2.5, pb: 2.5 }}>
        <AnimateButton>
          <Button variant="contained" size="large" component={Link} to="/apps/invoice/items/item-list">
            Salvar
          </Button>
        </AnimateButton>
      </Stack>
    </MainCard>
  );
}
