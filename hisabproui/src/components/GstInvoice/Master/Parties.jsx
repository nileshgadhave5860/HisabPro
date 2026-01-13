import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Paper,
  Button,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  Chip,
  InputAdornment,
  TablePagination,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import Autocomplete from '@mui/material/Autocomplete';
import {
  Add,
  Edit,
  Delete,
  Search,
  Close,
} from '@mui/icons-material';
import {
  getAllParties,
  addParty,
  updateParty,
  getAllPartyTypes,
} from '../../../services/GSTInvoice/PartyService';
import adminService from '../../../services/adminService';
import locationService from '../../../services/GSTInvoice/locationService';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';

const BalanceTypeEnum = {
  Debit: 'Debit',
  Credit: 'Credit',
};

const Parties = () => {
  const [parties, setParties] = useState([]);
  const [partyTypes, setPartyTypes] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const defaultCountryId = 1; // India
  const defaultStateId = 14; // Maharashtra
  const [formData, setFormData] = useState({
    partyId: 0,
    partyName: '',
    partyTypes: [],
    gstin: '',
    pan: '',
    email: '',
    addr1: '',
    addr2: '',
    mobile: '',
    countryId: '',
    stateId: '',
    pin: '',
    openingBalance: 0,
    openingBalanceType: 1,
  });
  const [error, setError] = useState(null);
  const [openSnackbar, setOpenSnackbar] = useState(false);

  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('sm'));

  useEffect(() => {
    fetchParties();
    fetchPartyTypes();
    fetchCountries();
  }, []);

  const fetchCountries = async () => {
    try {
      const data = await locationService.getAllCountries();
      setCountries(data);
    } catch (err) {
      setCountries([]);
    }
  };

  // Fetch states when countryId changes
  useEffect(() => {
    const fetchStates = async () => {
      if (formData.countryId) {
        try {
          const data = await locationService.getStatesByCountryId(formData.countryId);
          setStates(data);
        } catch {
          setStates([]);
        }
      } else {
        setStates([]);
      }
    };
    fetchStates();
  }, [formData.countryId, countries]);

  const fetchParties = async () => {
    try {
      // Get clientId and yearId from localStorage (userData)
      const userData = adminService.getUserData();
      const clientId = userData?.clientId || 0;
      const yearId = userData?.yearId || 0;
      const data = await getAllParties(clientId);
      setParties(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch parties');
      setOpenSnackbar(true);
    }
  };

  const fetchPartyTypes = async () => {
    try {
      const types = await getAllPartyTypes();
      setPartyTypes(types);
    } catch (err) {
      setError(err.message || 'Failed to fetch party types');
      setOpenSnackbar(true);
    }
  };

  const handleOpenDialog = (party = null) => {
    if (party) {
      // Convert partyTypes to array of partyType objects for Autocomplete
      let partyTypesArr = [];
      if (party.partyTypes) {
        let typeNames = [];
        if (Array.isArray(party.partyTypes)) {
          typeNames = party.partyTypes.map(pt => typeof pt === 'object' ? pt.typeName : pt);
        } else if (typeof party.partyTypes === 'string') {
          typeNames = party.partyTypes.split(',');
        }
        partyTypesArr = partyTypes.filter(pt => typeNames.includes(pt.typeName));
      }
      setFormData({
        partyId: party.partyId || 0,
        partyName: party.partyName || '',
        partyTypes: partyTypesArr,
        gstin: party.gstin || '',
        pan: party.pan || '',
        addr1: party.addr1 || '',
        addr2: party.addr2 || '',
        email: party.email || '',
        mobile: party.mobile || '',
        countryId: party.countryId || '',
        stateId: party.stateId || '',
        pin: party.pin || '',
        openingBalance: party.openingBalance || 0,
        openingBalanceType: party.openingBalanceType || 1,
      });
      setTimeout(() => setEditMode(true), 0);
    } else {
      setFormData({
        partyId: 0,
        partyName: '',
        partyTypes: [],
        gstin: '',
        pan: '',
        addr1: '',
        addr2: '',
        email: '',
        mobile: '',
        countryId: '',
        stateId: '',
        pin: '',
        openingBalance: 0,
        openingBalanceType: 1,
      });
      setEditMode(false);
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setFormData({
      partyId: 0,
      partyName: '',
      partyTypes: [],
      gstin: '',
      pan: '',
      addr1: '',
      addr2: '',
      email: '',
      mobile: '',
      countryId: '',
      stateId: '',
      pin: '',
      openingBalance: 0,
      openingBalanceType: 1,
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Removed unused handlePartyTypeChange

  const handleSubmit = async () => {
    try {
      const userData = adminService.getUserData();
      const clientId = userData?.clientId || 0;
      const yearId = userData?.yearId || 0;
      const partyRequest = {
        clientId,
        partyName: formData.partyName,
        gstin: formData.gstin,
        pan: formData.pan,
        addr1: formData.addr1,
        addr2: formData.addr2,
        countryId: formData.countryId,
        stateId: formData.stateId,
        pin: formData.pin,
        email: formData.email,
        mobile: formData.mobile,
        openingBalanceType: formData.openingBalanceType,
        openingBalance: formData.openingBalance,
        partyTypes: Array.isArray(formData.partyTypes)
          ? formData.partyTypes.map(pt => pt.typeName).join(',')
          : formData.partyTypes,
        yearId,
      };
      if (editMode) {
        await updateParty({ ...partyRequest, partyId: formData.partyId });
      } else {
        await addParty(partyRequest);
      }
      fetchParties();
      handleCloseDialog();
    } catch (err) {
      setError(err.message || 'Failed to save party');
      setOpenSnackbar(true);
    }
  };

  const handleDelete = (partyId) => {
    if (window.confirm('Are you sure you want to delete this party?')) {
      // TODO: Delete party API call
      console.log('Delete party:', partyId);
    }
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const filteredParties = parties.filter((party) =>
    party.partyName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    party.phone?.includes(searchTerm) ||
    party.gstin?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h4" sx={{ fontWeight: 600, color: 'primary.main' }}>
            Parties Master
          </Typography>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => handleOpenDialog()}
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              '&:hover': {
                background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
              },
            }}
          >
            Add Party
          </Button>
        </Box>

        <Paper sx={{ p: 3, mb: 3 }}>
          <TextField
            fullWidth
            placeholder="Search by name, phone, or GSTIN..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search />
                </InputAdornment>
              ),
            }}
            size="small"
          />
        </Paper>

        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow sx={{ background: 'linear-gradient(45deg, #667eea 30%, #764ba2 90%)' }}>
                <TableCell sx={{ fontWeight: 600, color: 'white' }}>partyName</TableCell>
                <TableCell sx={{ fontWeight: 600, color: 'white' }}>gstin</TableCell>
                <TableCell sx={{ fontWeight: 600, color: 'white' }}>pan</TableCell>
                <TableCell sx={{ fontWeight: 600, color: 'white' }}>addr1</TableCell>
                <TableCell sx={{ fontWeight: 600, color: 'white' }}>addr2</TableCell>
                <TableCell sx={{ fontWeight: 600, color: 'white' }}>countryName</TableCell>
                <TableCell sx={{ fontWeight: 600, color: 'white' }}>stateName</TableCell>
                <TableCell sx={{ fontWeight: 600, color: 'white' }}>pin</TableCell>
                <TableCell sx={{ fontWeight: 600, color: 'white' }}>email</TableCell>
                <TableCell sx={{ fontWeight: 600, color: 'white' }}>mobile</TableCell>
                <TableCell sx={{ fontWeight: 600, color: 'white' }}>openingBalanceType</TableCell>
                <TableCell sx={{ fontWeight: 600, color: 'white' }}>openingBalance</TableCell>
                <TableCell sx={{ fontWeight: 600, color: 'white' }}>partyTypes</TableCell>
                <TableCell sx={{ fontWeight: 600, color: 'white' }} align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredParties.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={14} align="center" sx={{ py: 4 }}>
                    <Typography variant="body2" color="text.secondary">
                      No parties found. Click "Add Party" to create one.
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                filteredParties
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((party) => (
                    <TableRow key={party.partyId} hover>
                      <TableCell>{party.partyName}</TableCell>
                      <TableCell>{party.gstin}</TableCell>
                      <TableCell>{party.pan}</TableCell>
                      <TableCell>{party.addr1}</TableCell>
                      <TableCell>{party.addr2}</TableCell>
                      <TableCell>{party.countryName}</TableCell>
                      <TableCell>{party.stateName}</TableCell>
                      <TableCell>{party.pin}</TableCell>
                      <TableCell>{party.email}</TableCell>
                      <TableCell>{party.mobile}</TableCell>
                      <TableCell>{party.openingBalanceType === 1 ? 'Debit' : party.openingBalanceType === 2 ? 'Credit' : party.openingBalanceType}</TableCell>
                      <TableCell>{party.openingBalance}</TableCell>
                      <TableCell>
                        {(() => {
                          let types = party.partyTypes;
                          if (typeof types === 'string') {
                            try {
                              if (types.startsWith('[') || types.startsWith('{')) {
                                types = JSON.parse(types);
                              } else if (types.startsWith('"') && types.endsWith('"')) {
                                types = [types.replace(/^"|"$/g, '')];
                              } else {
                                types = [types];
                              }
                            } catch {
                              types = [types];
                            }
                          }
                          if (!Array.isArray(types)) types = [types];
                          return types.map((type, idx) => (
                            <Chip key={idx} label={type} size="small" color="primary" sx={{ mr: 0.5 }} />
                          ));
                        })()}
                      </TableCell>
                      <TableCell align="center">
                        <IconButton 
                          size="small" 
                          color="primary"
                          onClick={() => handleOpenDialog(party)}
                        >
                          <Edit fontSize="small" />
                        </IconButton>
                        <IconButton 
                          size="small" 
                          color="error"
                          onClick={() => handleDelete(party.partyId)}
                        >
                          <Delete fontSize="small" />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))
              )}
            </TableBody>
          </Table>
          <TablePagination
            rowsPerPageOptions={[5, 10, 25]}
            component="div"
            count={filteredParties.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </TableContainer>

        {/* Add/Edit Dialog */}
        <Dialog 
          open={openDialog} 
          onClose={handleCloseDialog}
          maxWidth={false}
          fullScreen={fullScreen}
          PaperProps={{ sx: { maxWidth: '1050px' } }}
        >
          <DialogTitle sx={{ p: fullScreen ? 2 : 3, background: 'linear-gradient(45deg, #667eea 30%, #764ba2 90%)', color: 'white' }}>
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative' }}>
              <Typography variant="h6" sx={{ color: 'white', flex: 1, textAlign: 'center' }}>
                {editMode ? 'Edit Party' : 'Add New Party'}
              </Typography>
              <IconButton onClick={handleCloseDialog} size="small" sx={{ color: 'white', position: 'absolute', right: 0 }}>
                <Close />
              </IconButton>
            </Box>
          </DialogTitle>
          <DialogContent dividers sx={{ p: fullScreen ? 1 : 3 }}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6} md={3}>
                <TextField fullWidth label="Party Name *" name="partyName" value={formData.partyName} onChange={handleChange} size="small" required sx={{ minWidth: 300 }} />
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <TextField fullWidth label="GSTIN" name="gstin" value={formData.gstin} onChange={handleChange} size="small" sx={{ minWidth: 300 }} />
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <TextField fullWidth label="PAN" name="pan" value={formData.pan} onChange={handleChange} size="small" sx={{ minWidth: 300 }} />
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <TextField fullWidth label="Address 1" name="addr1" value={formData.addr1} onChange={handleChange} size="small" sx={{ minWidth: 300 }} />
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <TextField fullWidth label="Address 2" name="addr2" value={formData.addr2} onChange={handleChange} size="small" sx={{ minWidth: 300 }} />
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Autocomplete
                  id="country-autocomplete"
                  options={countries}
                  getOptionLabel={(option) => option.countryName || ''}
                  value={countries.find((c) => c.countryId === formData.countryId) || null}
                  onChange={(event, newValue) => {
                    setFormData((prev) => ({
                      ...prev,
                      countryId: newValue ? newValue.countryId : '',
                      country: newValue ? newValue.countryName : '',
                      stateId: '',
                      state: '',
                    }));
                  }}
                  renderInput={(params) => (
                    <TextField {...params} label="Country" placeholder="Select country" size="small" />
                  )}
                  size="small"
                  disabled={countries.length === 0}
                  sx={{ minHeight: 40, minWidth: 300 }}
                />
                <Autocomplete
                  id="state-autocomplete"
                  options={states}
                  getOptionLabel={(option) => option.stateName || ''}
                  value={states.find((s) => s.stateId === formData.stateId) || null}
                  onChange={(event, newValue) => {
                    setFormData((prev) => ({
                      ...prev,
                      stateId: newValue ? newValue.stateId : '',
                      state: newValue ? newValue.stateName : '',
                    }));
                  }}
                  renderInput={(params) => (
                    <TextField {...params} label="State" placeholder="Select state" size="small" />
                  )}
                  size="small"
                  disabled={states.length === 0}
                  sx={{ minHeight: 40, minWidth: 300 }}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <TextField fullWidth label="Pin" name="pin" value={formData.pin || ''} onChange={handleChange} size="small" sx={{ minWidth: 300 }} />
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <TextField fullWidth label="Email" name="email" type="email" value={formData.email} onChange={handleChange} size="small" sx={{ minWidth: 300 }} />
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <TextField fullWidth label="Mobile" name="mobile" value={formData.mobile || ''} onChange={handleChange} size="small" sx={{ minWidth: 300 }} />
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <FormControl fullWidth size="small" sx={{ minHeight: 40, minWidth: 300 }}>
                  <InputLabel>Opening Balance Type</InputLabel>
                  <Select name="openingBalanceType" value={formData.openingBalanceType || 1} onChange={handleChange} label="Opening Balance Type">
                    <MenuItem value={1}>Debit</MenuItem>
                    <MenuItem value={2}>Credit</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <TextField fullWidth label="Opening Balance" name="openingBalance" type="number" value={formData.openingBalance || 0} onChange={handleChange} size="small" sx={{ minWidth: 300 }} />
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Autocomplete
                  multiple
                  id="party-types-autocomplete"
                  options={partyTypes}
                  getOptionLabel={(option) => option.typeName}
                  value={formData.partyTypes || []}
                  onChange={(event, newValue) => {
                    setFormData((prev) => ({
                      ...prev,
                      partyTypes: newValue,
                    }));
                  }}
                  size="small"
                  renderInput={(params) => (
                    <TextField {...params} label="Party Types" placeholder="Select party types" size="small" />
                  )}
                  sx={{ minHeight: 40, minWidth: 300 }}
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ p: fullScreen ? 1 : 2, flexDirection: fullScreen ? 'column' : 'row' }}>
            <Button onClick={handleCloseDialog} variant="outlined" fullWidth={fullScreen} sx={{ mb: fullScreen ? 1 : 0 }}>
              Cancel
            </Button>
            <Button 
              onClick={handleSubmit} 
              variant="contained"
              fullWidth={fullScreen}
              sx={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
                },
                mb: fullScreen ? 1 : 0
              }}
            >
              {editMode ? 'Update' : 'Save'}
            </Button>
          </DialogActions>
        </Dialog>

        <Snackbar open={openSnackbar} autoHideDuration={6000} onClose={() => setOpenSnackbar(false)}>
          <Alert onClose={() => setOpenSnackbar(false)} severity="error" sx={{ width: '100%' }}>
            {error}
          </Alert>
        </Snackbar>
      </Container>
  );
};

export default Parties;
