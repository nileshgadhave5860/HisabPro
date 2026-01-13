import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Typography,
  Chip,
  FormControlLabel,
  Switch,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Search as SearchIcon,
} from '@mui/icons-material';
import moduleService from '../../../services/moduleService';
import sectionService from '../../../services/sectionService';
import menuService from '../../../services/menuService';

const MenuPage = () => {
  const [modules, setModules] = useState([]);
  const [sections, setSections] = useState([]);
  const [menus, setMenus] = useState([]);
  const [selectedModuleId, setSelectedModuleId] = useState('');
  const [selectedSectionId, setSelectedSectionId] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchQuery, setSearchQuery] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentMenu, setCurrentMenu] = useState({
    menuId: 0,
    menuName: '',
    isActive: true,
    sectionId: '',
    routePath: '',
    icon: ''
  });

  useEffect(() => {
    fetchModules();
  }, []);

  useEffect(() => {
    if (selectedModuleId) {
      fetchSections(selectedModuleId);
      setSelectedSectionId('');
      setMenus([]);
    } else {
      setSections([]);
      setSelectedSectionId('');
      setMenus([]);
    }
  }, [selectedModuleId]);

  useEffect(() => {
    if (selectedSectionId) {
      fetchMenus(selectedSectionId);
    } else {
      setMenus([]);
    }
  }, [selectedSectionId]);

  const fetchModules = async () => {
    try {
      const response = await moduleService.getAllModules();
      setModules(response || []);
    } catch (error) {
      console.error('Error fetching modules:', error);
    }
  };

  const fetchSections = async (moduleId) => {
    try {
      const response = await sectionService.getAllSections(moduleId);
      setSections(response || []);
    } catch (error) {
      console.error('Error fetching sections:', error);
    }
  };

  const fetchMenus = async (sectionId) => {
    try {
      const response = await menuService.getAllMenus(sectionId);
      setMenus(response || []);
    } catch (error) {
      console.error('Error fetching menus:', error);
    }
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleOpenDialog = (menu = null) => {
    if (menu) {
      setCurrentMenu(menu);
      setEditMode(true);
    } else {
      setCurrentMenu({
        menuId: 0,
        menuName: '',
        isActive: true,
        sectionId: selectedSectionId,
        routePath: '',
        icon: ''
      });
      setEditMode(false);
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setCurrentMenu({
      menuId: 0,
      menuName: '',
      isActive: true,
      sectionId: selectedSectionId,
      routePath: '',
      icon: ''
    });
    setEditMode(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCurrentMenu({
      ...currentMenu,
      [name]: value,
    });
  };

  const handleSwitchChange = (e) => {
    setCurrentMenu({
      ...currentMenu,
      isActive: e.target.checked,
    });
  };

  const handleSave = async () => {
    try {
      if (editMode) {
        await menuService.updateMenu(currentMenu);
      } else {
        await menuService.createMenu(currentMenu);
      }
      fetchMenus(selectedSectionId);
      handleCloseDialog();
    } catch (error) {
      console.error('Error saving menu:', error);
    }
  };

  const handleDelete = async (menuId) => {
    if (window.confirm('Are you sure you want to delete this menu?')) {
      try {
        // Update to set isActive to false instead of deleting
        const menuToUpdate = menus.find(m => m.menuId === menuId);
        await menuService.updateMenu({ ...menuToUpdate, isActive: false });
        fetchMenus(selectedSectionId);
      } catch (error) {
        console.error('Error deleting menu:', error);
      }
    }
  };

  const filteredMenus = menus.filter((menu) =>
    menu.menuName?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const paginatedMenus = filteredMenus.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
        <FormControl sx={{ minWidth: 200 }} size="small">
          <InputLabel>Select Module</InputLabel>
          <Select
            value={selectedModuleId}
            label="Select Module"
            onChange={e => setSelectedModuleId(e.target.value)}
          >
            <MenuItem value="">Select Module</MenuItem>
            {modules.map(module => (
              <MenuItem key={module.moduleId} value={module.moduleId}>{module.moduleName}</MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl sx={{ minWidth: 200 }} size="small" disabled={!selectedModuleId}>
          <InputLabel>Select Section</InputLabel>
          <Select
            value={selectedSectionId}
            label="Select Section"
            onChange={e => setSelectedSectionId(e.target.value)}
          >
            <MenuItem value="">Select Section</MenuItem>
            {sections.map(section => (
              <MenuItem key={section.sectionId} value={section.sectionId}>{section.sectionName}</MenuItem>
            ))}
          </Select>
        </FormControl>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => handleOpenDialog()}
          disabled={!selectedSectionId}
          sx={{
            background: 'linear-gradient(45deg, #667eea 30%, #764ba2 90%)',
            '&:hover': {
              background: 'linear-gradient(45deg, #764ba2 30%, #667eea 90%)',
            },
          }}
        >
          Add Menu
        </Button>
      </Box>

      <Paper sx={{ width: '100%', mb: 2, borderRadius: 2, boxShadow: 3 }}>
        <Box sx={{ p: 2 }}>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Search menus..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: '#667eea' }} />
                </InputAdornment>
              ),
            }}
          />
        </Box>

        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ background: 'linear-gradient(45deg, #667eea 30%, #764ba2 90%)' }}>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Menu Name</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Route Path</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Icon</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Status</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }} align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedMenus.map((menu) => (
                <TableRow key={menu.menuId} hover>
                  <TableCell sx={{ fontWeight: 500 }}>{menu.menuName}</TableCell>
                  <TableCell>{menu.routePath}</TableCell>
                  <TableCell>{menu.icon}</TableCell>
                  <TableCell>
                    <Chip
                      label={menu.isActive ? 'Active' : 'Inactive'}
                      color={menu.isActive ? 'success' : 'default'}
                      size="small"
                    />
                  </TableCell>
                  <TableCell align="center">
                    <IconButton
                      color="primary"
                      onClick={() => handleOpenDialog(menu)}
                      size="small"
                    >
                      <EditIcon />
                    </IconButton>
                    <IconButton
                      color="error"
                      onClick={() => handleDelete(menu.menuId)}
                      size="small"
                    >
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
              {paginatedMenus.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} align="center" sx={{ py: 3 }}>
                    <Typography variant="body1" color="textSecondary">
                      No menus found
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={filteredMenus.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Paper>

      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ background: 'linear-gradient(45deg, #667eea 30%, #764ba2 90%)', color: 'white' }}>
          {editMode ? 'Edit Menu' : 'Add New Menu'}
        </DialogTitle>
        <DialogContent sx={{ mt: 2 }}>
          <TextField
            fullWidth
            label="Menu Name"
            name="menuName"
            value={currentMenu.menuName}
            onChange={handleInputChange}
            margin="normal"
            required
          />
          <TextField
            fullWidth
            label="Route Path"
            name="routePath"
            value={currentMenu.routePath}
            onChange={handleInputChange}
            margin="normal"
          />
          <TextField
            fullWidth
            label="Icon"
            name="icon"
            value={currentMenu.icon}
            onChange={handleInputChange}
            margin="normal"
          />
          <FormControlLabel
            control={
              <Switch
                checked={currentMenu.isActive}
                onChange={handleSwitchChange}
                color="primary"
              />
            }
            label="Active"
            sx={{ mt: 2 }}
          />
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={handleCloseDialog} color="inherit">
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            variant="contained"
            sx={{
              background: 'linear-gradient(45deg, #667eea 30%, #764ba2 90%)',
              '&:hover': {
                background: 'linear-gradient(45deg, #764ba2 30%, #667eea 90%)',
              },
            }}
          >
            {editMode ? 'Update' : 'Save'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default MenuPage;
