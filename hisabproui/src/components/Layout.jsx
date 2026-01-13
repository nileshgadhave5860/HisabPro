import React, { useEffect, useState } from 'react';
import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Menu,
  MenuItem,
  Avatar,
  Divider,
  ListItemIcon,
  ListItemText,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  Collapse,
  useMediaQuery,
  useTheme,
  Tooltip,
} from '@mui/material';
import {
  AccountCircle,
  Logout,
  Person,
  Business,
  CalendarMonth,
  Menu as MenuIcon,
  ExpandLess,
  ExpandMore,
  ChevronRight,
  ChevronLeft,
  Dashboard,
  Settings,
  People,
  Description,
  Assessment,
  ShoppingCart,
  Inventory,
  Receipt,
  AttachMoney,
  AccountBalance,
  Category,
  Circle,
  Home,
} from '@mui/icons-material';
import { useNavigate, useLocation, Outlet } from 'react-router-dom';
import { adminService } from '../services';

const drawerWidth = 260;

// Icon mapping function
const getIconComponent = (iconName) => {
  const iconMap = {
    'Dashboard': Dashboard,
    'Settings': Settings,
    'People': People,
    'Person': Person,
    'Description': Description,
    'Assessment': Assessment,
    'ShoppingCart': ShoppingCart,
    'Inventory': Inventory,
    'Receipt': Receipt,
    'AttachMoney': AttachMoney,
    'AccountBalance': AccountBalance,
    'Category': Category,
    'Circle': Circle,
  };
  
  return iconMap[iconName] || Circle;
};

const Layout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [userData, setUserData] = useState(null);
  const [anchorEl, setAnchorEl] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopOpen, setDesktopOpen] = useState(true);
  const [modules, setModules] = useState([]);
  const [expandedModules, setExpandedModules] = useState({});
  const [expandedSections, setExpandedSections] = useState({});

  useEffect(() => {
    const user = adminService.getUserData();
    if (!user) {
      navigate('/login');
    } else {
      setUserData(user);
      fetchModules(user.roleId);
    }
    
    // Always default to open, but allow localStorage to override
    const savedDrawerState = localStorage.getItem('desktopDrawerOpen');
    if (savedDrawerState !== null) {
      setDesktopOpen(savedDrawerState === 'true');
    } else {
      // Default to open if no saved state
      setDesktopOpen(true);
      localStorage.setItem('desktopDrawerOpen', 'true');
    }
  }, [navigate]);

  const fetchModules = async (roleId) => {
    try {
      const data = await adminService.getModulesByRole(roleId);
      setModules(data);
    } catch (err) {
      console.error('Failed to fetch modules:', err);
    }
  };

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleDesktopDrawerToggle = () => {
    const newState = !desktopOpen;
    setDesktopOpen(newState);
    localStorage.setItem('desktopDrawerOpen', newState.toString());
  };

  const handleModuleToggle = (moduleId) => {
    setExpandedModules(prev => ({
      ...prev,
      [moduleId]: !prev[moduleId]
    }));
  };

  const handleSectionToggle = (sectionId) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  const handleMenuClick = (routePath) => {
    if (routePath) {
      navigate(routePath);
      if (isMobile) {
        setMobileOpen(false);
      }
    }
  };

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    adminService.logout();
    localStorage.removeItem('userData');
    navigate('/login');
  };

  if (!userData) {
    return null;
  }

  const drawer = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Toolbar 
        sx={{ 
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: '#fff',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          Navigation
        </Typography>
        {!isMobile && (
          <Tooltip title={desktopOpen ? "Collapse menu" : "Expand menu"}>
            <IconButton 
              onClick={handleDesktopDrawerToggle} 
              sx={{ color: '#fff' }}
              size="small"
            >
              {desktopOpen ? <ChevronLeft /> : <MenuIcon />}
            </IconButton>
          </Tooltip>
        )}
      </Toolbar>
      <Divider />
      <Box sx={{ flexGrow: 1, overflow: 'auto' }}>
        <List sx={{ pt: 1, px: 1 }}>
          {modules.map((module) => (
            <Box key={module.moduleId} sx={{ mb: 0.5 }}>
              <ListItemButton 
                onClick={() => handleModuleToggle(module.moduleId)}
                sx={{
                  borderRadius: 2,
                  mb: 0.5,
                  bgcolor: expandedModules[module.moduleId] ? 'action.selected' : 'transparent',
                  '&:hover': {
                    bgcolor: 'action.hover',
                  },
                }}
              >
                <ListItemText 
                  primary={module.moduleName} 
                  primaryTypographyProps={{ 
                    fontWeight: 600, 
                    fontSize: '0.95rem',
                    color: expandedModules[module.moduleId] ? 'primary.main' : 'text.primary',
                  }}
                />
                {expandedModules[module.moduleId] ? <ExpandLess /> : <ExpandMore />}
              </ListItemButton>
              <Collapse in={expandedModules[module.moduleId]} timeout="auto" unmountOnExit>
                <List component="div" disablePadding>
                  {module.sections?.map((section) => (
                    <Box key={section.sectionId}>
                      <ListItemButton 
                        sx={{ 
                          pl: 3,
                          borderRadius: 2,
                          mb: 0.5,
                          '&:hover': {
                            bgcolor: 'action.hover',
                          },
                        }} 
                        onClick={() => handleSectionToggle(section.sectionId)}
                      >
                        <ListItemText 
                          primary={section.sectionName}
                          primaryTypographyProps={{ 
                            fontSize: '0.9rem', 
                            color: 'text.secondary',
                            fontWeight: expandedSections[section.sectionId] ? 600 : 400,
                          }}
                        />
                        {expandedSections[section.sectionId] ? <ExpandLess fontSize="small" /> : <ExpandMore fontSize="small" />}
                      </ListItemButton>
                      <Collapse in={expandedSections[section.sectionId]} timeout="auto" unmountOnExit>
                        <List component="div" disablePadding>
                          {section.menus?.map((menu) => {
                            const isActive = location.pathname === menu.routePath;
                            const IconComponent = menu.icon ? getIconComponent(menu.icon) : null;
                            
                            return (
                              <ListItemButton 
                                key={menu.menuId}
                                sx={{ 
                                  pl: 5,
                                  py: 0.75,
                                  borderRadius: 2,
                                  mb: 0.5,
                                  bgcolor: isActive ? 'primary.main' : 'transparent',
                                  color: isActive ? '#fff' : 'text.primary',
                                  '&:hover': {
                                    bgcolor: isActive ? 'primary.dark' : 'action.hover',
                                  },
                                  transition: 'all 0.2s',
                                }}
                                onClick={() => handleMenuClick(menu.routePath)}
                              >
                                {IconComponent ? (
                                  <IconComponent 
                                    sx={{ 
                                      fontSize: 20, 
                                      mr: 1.5,
                                      color: isActive ? '#fff' : 'primary.main',
                                    }} 
                                  />
                                ) : (
                                  <ChevronRight 
                                    sx={{ 
                                      fontSize: 18, 
                                      mr: 1,
                                      color: isActive ? '#fff' : 'text.secondary',
                                    }} 
                                  />
                                )}
                                <ListItemText 
                                  primary={menu.menuName}
                                  primaryTypographyProps={{ 
                                    fontSize: '0.85rem',
                                    fontWeight: isActive ? 600 : 400,
                                  }}
                                />
                              </ListItemButton>
                            );
                          })}
                        </List>
                      </Collapse>
                    </Box>
                  ))}
                </List>
              </Collapse>
            </Box>
          ))}
        </List>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex' }}>
      <AppBar 
        position="fixed" 
        sx={{ 
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          zIndex: (theme) => theme.zIndex.drawer + 1,
          boxShadow: 3,
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { md: 'none' } }}
          >
            <MenuIcon />
          </IconButton>

          {!desktopOpen && !isMobile && (
            <Tooltip title="Expand menu">
              <IconButton
                color="inherit"
                aria-label="expand drawer"
                edge="start"
                onClick={handleDesktopDrawerToggle}
                sx={{ mr: 2 }}
              >
                <MenuIcon />
              </IconButton>
            </Tooltip>
          )}

          <Tooltip title="Dashboard">
            <IconButton
              color="inherit"
              onClick={() => navigate('/dashboard')}
              size="large"
              sx={{ mr: 2 }}
            >
              <Home />
            </IconButton>
          </Tooltip>
          
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 600 }}>
            HisabPro
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>

            <Box sx={{ display: { xs: 'none', sm: 'block' }, textAlign: 'right' }}>
              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                {userData.fullName}
              </Typography>
              <Typography variant="caption" color="grey.400">
                {userData.roleName}
              </Typography>
            </Box>

            <IconButton
              size="large"
              edge="end"
              aria-label="account of current user"
              aria-controls="user-menu"
              aria-haspopup="true"
              onClick={handleMenuOpen}
              color="inherit"
            >
              <Avatar
                sx={{
                  width: 40,
                  height: 40,
                  bgcolor: '#fff',
                  color: '#764ba2',
                  fontSize: '1rem',
                  fontWeight: 600,
                }}
              >
                {userData.fullName?.charAt(0).toUpperCase()}
              </Avatar>
            </IconButton>
          </Box>

          <Menu
            id="user-menu"
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'right',
            }}
            transformOrigin={{
              vertical: 'top',
              horizontal: 'right',
            }}
            PaperProps={{
              sx: {
                mt: 1,
                minWidth: 250,
              },
            }}
          >
            <Box sx={{ px: 2, py: 1.5 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                {userData.fullName}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                User ID: {userData.userId}
              </Typography>
            </Box>
            <Divider />

            <MenuItem sx={{ py: 1.5 }}>
              <ListItemIcon>
                <Person fontSize="small" />
              </ListItemIcon>
              <ListItemText
                primary={userData.roleName}
                secondary={userData.isAdmin ? 'Administrator' : 'User'}
              />
            </MenuItem>

            <MenuItem sx={{ py: 1.5 }}>
              <ListItemIcon>
                <Business fontSize="small" />
              </ListItemIcon>
              <ListItemText
                primary="Client ID"
                secondary={userData.clientId}
              />
            </MenuItem>

            <MenuItem sx={{ py: 1.5 }}>
              <ListItemIcon>
                <CalendarMonth fontSize="small" />
              </ListItemIcon>
              <ListItemText
                primary="Financial Year"
                secondary={userData.yearValue}
              />
            </MenuItem>

            <Divider />

            <MenuItem onClick={handleLogout} sx={{ py: 1.5, color: 'error.main' }}>
              <ListItemIcon>
                <Logout fontSize="small" color="error" />
              </ListItemIcon>
              <ListItemText primary="Logout" />
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true, // Better open performance on mobile.
        }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
        }}
      >
        {drawer}
      </Drawer>

      {/* Desktop Drawer */}
      <Drawer
        variant="persistent"
        sx={{
          display: { xs: 'none', md: 'block' },
          width: desktopOpen ? drawerWidth : 0,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
            borderRight: '1px solid rgba(0, 0, 0, 0.12)',
            boxShadow: 2,
            transition: theme.transitions.create(['width', 'margin'], {
              easing: theme.transitions.easing.sharp,
              duration: theme.transitions.duration.enteringScreen,
            }),
          },
        }}
        open={desktopOpen}
      >
        {drawer}
      </Drawer>

      <Box 
        component="main" 
        sx={{ 
          flexGrow: 1,
          p: { xs: 2, sm: 3 },
          width: { 
            xs: '100%', 
            md: desktopOpen ? `calc(100% - ${drawerWidth}px)` : '100%'
          },
          mt: { xs: '56px', sm: '64px' },
          minHeight: 'calc(100vh - 64px)',
          transition: theme.transitions.create(['width', 'margin'], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.enteringScreen,
          }),
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
};

export default Layout;
