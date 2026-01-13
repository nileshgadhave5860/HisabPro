import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import { Login, Signup, Dashboard, Parties, Module, Layout, Section } from './components';
import MenuPage from './components/Administrator/Master/MenuPage';
import './App.css';

// Create Material UI theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#667eea',
    },
    secondary: {
      main: '#764ba2',
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          <Route element={<Layout />}>
           <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/administrator/modules" element={<Module />} />
          <Route path="/administrator/Section" element={<Section />} />
          <Route path="/administrator/Menu" element={<MenuPage />} />
          <Route path="/gst-invoice/Parties" element={<Parties />} />
         
          </Route>
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
