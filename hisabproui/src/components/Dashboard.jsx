import React, { useEffect, useState } from 'react';
import { Box, Container, Typography, Paper, Grid, Card, CardContent } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { adminService } from '../services';

const Dashboard = () => {
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    // Get user data from localStorage
    const user = adminService.getUserData();
    
    if (!user) {
      // If no user data, redirect to login
      navigate('/login');
    } else {
      setUserData(user);
    }
  }, [navigate]);

  if (!userData) {
    return null; // or a loading spinner
  }

  return (
    <Box
        sx={{
          minHeight: { xs: 'calc(100vh - 80px)', sm: 'calc(100vh - 112px)' },
          background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
          color: '#fff',
          p: 0,
          m: { xs: -2, sm: -3 },
        }}
      >
        <Container maxWidth="lg" sx={{ py: { xs: 2, sm: 3, md: 4 } }}>
          <Typography variant="h4" sx={{ mb: { xs: 2, sm: 3, md: 4 }, fontWeight: 600, fontSize: { xs: '1.75rem', sm: '2rem', md: '2.125rem' } }}>
            Welcome, {userData.fullName}
          </Typography>

          <Grid container spacing={{ xs: 2, sm: 3 }}>
            <Grid item xs={12} sm={6} md={4}>
              <Card sx={{ 
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: '#fff',
                boxShadow: 3,
              }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom sx={{ fontSize: { xs: '1rem', sm: '1.25rem' } }}>
                    Client Information
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.9, fontSize: { xs: '0.875rem', sm: '0.875rem' } }}>
                    Client ID: {userData.clientId}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} sm={6} md={4}>
              <Card sx={{ 
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: '#fff',
                boxShadow: 3,
              }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom sx={{ fontSize: { xs: '1rem', sm: '1.25rem' } }}>
                    Role
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.9, fontSize: { xs: '0.875rem', sm: '0.875rem' } }}>
                    {userData.roleName}
                  </Typography>
                  <Typography variant="caption" sx={{ opacity: 0.8, fontSize: { xs: '0.75rem', sm: '0.75rem' } }}>
                    {userData.isAdmin ? 'Administrator' : 'User'}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} sm={6} md={4}>
              <Card sx={{ 
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: '#fff',
                boxShadow: 3,
              }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom sx={{ fontSize: { xs: '1rem', sm: '1.25rem' } }}>
                    Financial Year
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.9, fontSize: { xs: '0.875rem', sm: '0.875rem' } }}>
                    {userData.yearValue}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12}>
              <Paper 
                sx={{ 
                  p: { xs: 2, sm: 3 }, 
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  backdropFilter: 'blur(10px)',
                  color: '#fff',
                  minHeight: { xs: '300px', sm: '400px' },
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                }}
              >
                <Typography variant="h5" sx={{ opacity: 0.7, fontSize: { xs: '1.25rem', sm: '1.5rem' } }}>
                  Dashboard Content Coming Soon...
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>
  );
};

export default Dashboard;
