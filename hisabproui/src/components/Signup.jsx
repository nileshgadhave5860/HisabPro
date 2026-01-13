import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  TextField,
  Button,
  Typography,
  Paper,
  Alert,
  CircularProgress,
  InputAdornment,
  IconButton,
  Grid,
  Stepper,
  Step,
  StepLabel,
  Avatar,
  Checkbox,
  FormControlLabel,
  FormGroup,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  PersonAdd,
  ArrowBack,
  ArrowForward,
  AccountBalance,
  ExpandMore,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { adminService } from '../services';
import locationService from '../services/locationService';

const Signup = () => {
    const [countries, setCountries] = useState([]);
    const [states, setStates] = useState([]);
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [userError, setUserError] = useState('');
  const [success, setSuccess] = useState('');
  const [modules, setModules] = useState([]);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [confirmData, setConfirmData] = useState(false);

  const [formData, setFormData] = useState({
    // Client Information
    clientName: '',
    contactPerson: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    state: 'Maharashtra',
    country: 'India',
    gstin: '',
    pan: '',
    // User Information
    userName: '',
    fullName: '',
    password: '',
    confirmPassword: '',
    // Year Information
    yearValue: new Date().getFullYear().toString(),
    // Role Configuration
    menuIds: [],
  });

  const steps = ['Client Details', 'User Details', 'Menu Access', 'Year & Settings'];

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const data = await locationService.getAllCountries();
        setCountries(data);
      } catch (err) {
        console.error('Failed to fetch countries:', err);
      }
    };
    fetchCountries();
  }, []);

  useEffect(() => {
    if (formData.country) {
      const selectedCountry = countries.find(c => c.countryName === formData.country);
      if (selectedCountry) {
        locationService.getStatesByCountryId(selectedCountry.countryId)
          .then(data => setStates(data))
          .catch(err => setStates([]));
      } else {
        setStates([]);
      }
    } else {
      setStates([]);
    }
  }, [formData.country, countries]);

  useEffect(() => {
    const fetchModules = async () => {
      try {
        const data = await adminService.getAllModules();
        setModules(data);
        // Auto-select all menu IDs by default
        const allMenuIds = [];
        data.forEach(module => {
          module.sections?.forEach(section => {
            section.menus?.forEach(menu => {
              allMenuIds.push(menu.menuId);
            });
          });
        });
        setFormData(prev => ({
          ...prev,
          menuIds: allMenuIds
        }));
      } catch (err) {
        console.error('Failed to fetch modules:', err);
      }
    };
    fetchModules();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === 'country' ? { state: '' } : {})
    }));
    if (error) setError('');
  };

  const handleMenuToggle = (menuId) => {
    setFormData((prev) => {
      const menuIds = prev.menuIds.includes(menuId)
        ? prev.menuIds.filter((id) => id !== menuId)
        : [...prev.menuIds, menuId];
      return { ...prev, menuIds };
    });
  };

  const handleNext = async () => {
    setError('');
    setUserError('');
    
    if (!validateStep(activeStep)) {
      return;
    }
    
    // Check if username already exists when moving from step 1 to step 2
    if (activeStep === 1) {
      try {
        setLoading(true);
        const response = await adminService.checkUserExists(formData.userName);
        if (response.exists) {
          setUserError('Username already exists. Please choose a different username.');
          setLoading(false);
          return;
        }
      } catch (err) {
        setError('Failed to verify username. Please try again.');
        setLoading(false);
        return;
      } finally {
        setLoading(false);
      }
    }
    
    setActiveStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
    setError('');
    setUserError('');
  };

  const validateStep = (step) => {
    switch (step) {
      case 0:
        if (!formData.clientName) {
          setError('Client name is required');
          return false;
        }
        if (!formData.email) {
          setError('Email is required');
          return false;
        }
        break;
      case 1:
        if (!formData.userName) {
          setError('Username is required');
          return false;
        }
        if (!formData.fullName) {
          setError('Full name is required');
          return false;
        }
        if (!formData.password) {
          setError('Password is required');
          return false;
        }
        if (formData.password !== formData.confirmPassword) {
          setError('Passwords do not match');
          return false;
        }
        break;
      case 2:
        if (formData.menuIds.length === 0) {
          setError('Please select at least one menu');
          return false;
        }
        break;
      case 3:
        if (!formData.yearValue) {
          setError('Year is required');
          return false;
        }
        if (!confirmData) {
          setError('Please confirm that the information provided is correct');
          return false;
        }
        if (!acceptTerms) {
          setError('Please accept the Terms & Conditions');
          return false;
        }
        break;
      default:
        return true;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    // Remove confirmPassword before sending
    const { confirmPassword, ...registrationData } = formData;

    try {
      const response = await adminService.register(registrationData);

      if (response.isSuccess) {
        setSuccess(response.message || 'Registration successful!');
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      } else {
        setError(response.message || 'Registration failed. Please try again.');
      }
    } catch (err) {
      setError(err.message || 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const renderStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Client Name"
                name="clientName"
                value={formData.clientName}
                onChange={handleChange}
                required
                disabled={loading}
                size="small"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Contact Person"
                name="contactPerson"
                value={formData.contactPerson}
                onChange={handleChange}
                disabled={loading}
                size="small"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                disabled={loading}
                size="small"
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
                disabled={loading}
                size="small"
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                multiline
                rows={2}
                disabled={loading}
                size="small"
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth
                label="City"
                name="city"
                value={formData.city}
                onChange={handleChange}
                disabled={loading}
                size="small"
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth
                label="City"
                name="city"
                value={formData.city}
                onChange={handleChange}
                disabled={loading}
                size="small"
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                select
                fullWidth
                label="Country"
                name="country"
                value={formData.country}
                onChange={handleChange}
                disabled={loading || countries.length === 0}
                size="small"
              >
                {countries.map(country => (
                  <option key={country.countryId} value={country.countryName}>{country.countryName}</option>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                select
                fullWidth
                label="State"
                name="state"
                value={formData.state}
                onChange={handleChange}
                disabled={loading || states.length === 0}
                size="small"
              >
                {states.map(state => (
                  <option key={state.stateId} value={state.stateName}>{state.stateName}</option>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="GSTIN"
                name="gstin"
                value={formData.gstin}
                onChange={handleChange}
                disabled={loading}
                size="small"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="PAN"
                name="pan"
                value={formData.pan}
                onChange={handleChange}
                disabled={loading}
                size="small"
              />
            </Grid>
          </Grid>
        );
      case 1:
        return (
          <Grid container spacing={2}>
            {userError && (
              <Grid item xs={12}>
                <Alert severity="error">{userError}</Alert>
              </Grid>
            )}
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Full Name"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
                disabled={loading}
                size="small"
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Username"
                name="userName"
                value={formData.userName}
                onChange={handleChange}
                required
                disabled={loading}
                size="small"
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={handleChange}
                required
                disabled={loading}
                size="small"
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                        disabled={loading}
                        size="small"
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Confirm Password"
                name="confirmPassword"
                type={showPassword ? 'text' : 'password'}
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                disabled={loading}
                size="small"
              />
            </Grid>
          </Grid>
        );
      case 2:
        return (
          <Box>
            <Typography variant="subtitle1" gutterBottom sx={{ mb: 2 }}>
              Select Menu Access Rights
            </Typography>
            <Box sx={{ maxHeight: '400px', overflow: 'auto' }}>
              {modules.length === 0 ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
                  <CircularProgress size={30} />
                </Box>
              ) : (
                modules.map((module) => (
                  <Accordion key={module.moduleId} sx={{ mb: 1 }}>
                    <AccordionSummary expandIcon={<ExpandMore />}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                        {module.moduleName}
                      </Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      {module.sections && module.sections.length > 0 ? (
                        module.sections.map((section) => (
                          <Box key={section.sectionId} sx={{ mb: 2 }}>
                            <Typography variant="body2" sx={{ fontWeight: 500, mb: 1, color: 'primary.main' }}>
                              {section.sectionName}
                            </Typography>
                            <FormGroup sx={{ pl: 2 }}>
                              {section.menus && section.menus.length > 0 ? (
                                section.menus.map((menu) => (
                                  <FormControlLabel
                                    key={menu.menuId}
                                    control={
                                      <Checkbox
                                        checked={formData.menuIds.includes(menu.menuId)}
                                        onChange={() => handleMenuToggle(menu.menuId)}
                                        size="small"
                                      />
                                    }
                                    label={
                                      <Typography variant="body2">
                                        {menu.menuName}
                                      </Typography>
                                    }
                                  />
                                ))
                              ) : (
                                <Typography variant="caption" color="text.secondary">
                                  No menus available
                                </Typography>
                              )}
                            </FormGroup>
                          </Box>
                        ))
                      ) : (
                        <Typography variant="caption" color="text.secondary">
                          No sections available
                        </Typography>
                      )}
                    </AccordionDetails>
                  </Accordion>
                ))
              )}
            </Box>
            {formData.menuIds.length > 0 && (
              <Typography variant="caption" color="success.main" sx={{ mt: 2, display: 'block' }}>
                {formData.menuIds.length} menu(s) selected
              </Typography>
            )}
          </Box>
        );
      case 3:
        return (
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Financial Year"
                name="yearValue"
                value={formData.yearValue}
                onChange={handleChange}
                required
                disabled={loading}
                size="small"
                helperText="e.g., 2026 or 2025-2026"
              />
            </Grid>
            <Grid item xs={12}>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Menu access rights have been configured based on your selection.
              </Typography>
            </Grid>
            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={confirmData}
                    onChange={(e) => setConfirmData(e.target.checked)}
                    color="primary"
                  />
                }
                label={
                  <Typography variant="body2">
                    I confirm that all information provided is correct and accurate
                  </Typography>
                }
              />
            </Grid>
            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={acceptTerms}
                    onChange={(e) => setAcceptTerms(e.target.checked)}
                    color="primary"
                  />
                }
                label={
                  <Typography variant="body2">
                    I accept the{' '}
                    <Typography
                      component="span"
                      variant="body2"
                      sx={{ color: 'primary.main', cursor: 'pointer', textDecoration: 'underline' }}
                      onClick={(e) => {
                        e.preventDefault();
                        window.open('/terms-and-conditions', '_blank');
                      }}
                    >
                      Terms & Conditions
                    </Typography>
                  </Typography>
                }
              />
            </Grid>
          </Grid>
        );
      default:
        return null;
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        py: { xs: 2, sm: 4 },
      }}
    >
      <Container maxWidth="md">
        <Paper
          elevation={10}
          sx={{
            p: { xs: 2, sm: 3, md: 4 },
            width: '100%',
            borderRadius: 3,
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)',
            maxHeight: { xs: '95vh', sm: 'auto' },
            overflow: 'auto',
          }}
        >
          <Box sx={{ mb: { xs: 2, sm: 3 }, textAlign: 'center' }}>
            <Avatar
              sx={{
                width: { xs: 60, sm: 70 },
                height: { xs: 60, sm: 70 },
                margin: '0 auto 12px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              }}
            >
              <AccountBalance sx={{ fontSize: { xs: 35, sm: 45 } }} />
            </Avatar>
            <Typography 
              variant="h5"
              component="h1" 
              gutterBottom
              sx={{ 
                fontWeight: 'bold',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontSize: { xs: '1.5rem', sm: '2rem' },
              }}
            >
              Create Account
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>
              Register your organization with HisabPro
            </Typography>
          </Box>

          <Stepper 
            activeStep={activeStep} 
            sx={{ 
              mb: { xs: 2, sm: 3 },
              '& .MuiStepLabel-label': {
                fontSize: { xs: '0.7rem', sm: '0.875rem' },
              },
            }}
          >
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>

          {error && (
            <Alert severity="error" sx={{ mb: 2, fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>
              {error}
            </Alert>
          )}

          {success && (
            <Alert severity="success" sx={{ mb: 2, fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>
              {success}
            </Alert>
          )}

          <form onSubmit={handleSubmit}>
            <Box sx={{ mb: { xs: 2, sm: 3 } }}>{renderStepContent(activeStep)}</Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 1 }}>
              <Button
                onClick={handleBack}
                disabled={activeStep === 0 || loading}
                startIcon={<ArrowBack />}
                size="small"
              >
                Back
              </Button>

              {activeStep === steps.length - 1 ? (
                <Button
                  type="submit"
                  variant="contained"
                  disabled={loading}
                  startIcon={
                    loading ? <CircularProgress size={16} /> : <PersonAdd />
                  }
                  size="small"
                  sx={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
                    },
                  }}
                >
                  {loading ? 'Registering...' : 'Register'}
                </Button>
              ) : (
                <Button
                  variant="contained"
                  onClick={handleNext}
                  disabled={loading}
                  endIcon={<ArrowForward />}
                  size="small"
                  sx={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
                    },
                  }}
                >
                  Next
                </Button>
              )}
            </Box>
          </form>

          <Box sx={{ textAlign: 'center', mt: 2 }}>
            <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>
              Already have an account?{' '}
              <Button
                variant="text"
                onClick={() => navigate('/login')}
                disabled={loading}
                size="small"
                sx={{ 
                  color: '#667eea',
                  '&:hover': {
                    color: '#764ba2',
                  },
                }}
              >
                Sign In
              </Button>
            </Typography>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default Signup;
