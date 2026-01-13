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

const Section = () => {
  const [sections, setSections] = useState([]);
  const [modules, setModules] = useState([]);
  const [selectedModuleId, setSelectedModuleId] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchQuery, setSearchQuery] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentSection, setCurrentSection] = useState({
    sectionId: 0,
    sectionName: '',
    description: '',
    isActive: true,
    moduleId: ''
  });

  useEffect(() => {
    fetchModules();
  }, []);

  useEffect(() => {
    if (selectedModuleId) {
      fetchSections(selectedModuleId);
    } else {
      setSections([]);
    }
  }, [selectedModuleId]);

  const fetchSections = async (moduleId) => {
    try {
      const response = await sectionService.getAllSections(moduleId);
      setSections(response || []);
    } catch (error) {
      console.error('Error fetching sections:', error);
    }
  };

  const fetchModules = async () => {
    try {
      const response = await moduleService.getAllModules();
      setModules(response || []);
    } catch (error) {
      console.error('Error fetching modules:', error);
    }
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleOpenDialog = (section = null) => {
    if (section) {
      setCurrentSection(section);
      setEditMode(true);
    } else {
      setCurrentSection({
        sectionId: 0,
        sectionName: '',
        description: '',
        isActive: true,
        moduleId: ''
      });
      setEditMode(false);
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setCurrentSection({
      sectionId: 0,
      sectionName: '',
      description: '',
      isActive: true,
      moduleId: ''
    });
    setEditMode(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCurrentSection({
      ...currentSection,
      [name]: value,
    });
  };

  const handleSwitchChange = (e) => {
    setCurrentSection({
      ...currentSection,
      isActive: e.target.checked,
    });
  };

  const handleSave = async () => {
    try {
      if (editMode) {
        await sectionService.updateSection(currentSection);
      } else {
        await sectionService.createSection(currentSection);
      }
      fetchSections();
      handleCloseDialog();
    } catch (error) {
      console.error('Error saving section:', error);
    }
  };

  const handleDelete = async (sectionId) => {
    if (window.confirm('Are you sure you want to delete this section?')) {
      try {
        // Update to set isActive to false instead of deleting
        const sectionToUpdate = sections.find(s => s.sectionId === sectionId);
        await sectionService.updateSection({ ...sectionToUpdate, isActive: false });
        fetchSections();
      } catch (error) {
        console.error('Error deleting section:', error);
      }
    }
  };

  const filteredSections = sections.filter((section) =>
    section.sectionName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    section.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const paginatedSections = filteredSections.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#667eea' }}>
          Section Master
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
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
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => handleOpenDialog()}
            sx={{
              background: 'linear-gradient(45deg, #667eea 30%, #764ba2 90%)',
              '&:hover': {
                background: 'linear-gradient(45deg, #764ba2 30%, #667eea 90%)',
              },
            }}
          >
            Add Section
          </Button>
        </Box>
      </Box>

      <Paper sx={{ width: '100%', mb: 2, borderRadius: 2, boxShadow: 3 }}>
        <Box sx={{ p: 2 }}>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Search sections..."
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
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Section Name</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Module</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Description</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>Status</TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }} align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedSections.map((section) => (
                <TableRow key={section.sectionId} hover>
                  <TableCell sx={{ fontWeight: 500 }}>{section.sectionName}</TableCell>
                  <TableCell>{modules.find(m => m.moduleId === section.moduleId)?.moduleName || ''}</TableCell>
                  <TableCell>{section.description}</TableCell>
                  <TableCell>
                    <Chip
                      label={section.isActive ? 'Active' : 'Inactive'}
                      color={section.isActive ? 'success' : 'default'}
                      size="small"
                    />
                  </TableCell>
                  <TableCell align="center">
                    <IconButton
                      color="primary"
                      onClick={() => handleOpenDialog(section)}
                      size="small"
                    >
                      <EditIcon />
                    </IconButton>
                    <IconButton
                      color="error"
                      onClick={() => handleDelete(section.sectionId)}
                      size="small"
                    >
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
              {paginatedSections.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} align="center" sx={{ py: 3 }}>
                    <Typography variant="body1" color="textSecondary">
                      No sections found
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
          count={filteredSections.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Paper>

      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ background: 'linear-gradient(45deg, #667eea 30%, #764ba2 90%)', color: 'white' }}>
          {editMode ? 'Edit Section' : 'Add New Section'}
        </DialogTitle>
        <DialogContent sx={{ mt: 2 }}>
          <TextField
            fullWidth
            label="Section Name"
            name="sectionName"
            value={currentSection.sectionName}
            onChange={handleInputChange}
            margin="normal"
            required
          />
          <FormControl fullWidth margin="normal" required>
            <InputLabel>Module</InputLabel>
            <Select
              name="moduleId"
              value={currentSection.moduleId}
              onChange={handleInputChange}
              label="Module"
            >
              {modules.map((module) => (
                <MenuItem key={module.moduleId} value={module.moduleId}>
                  {module.moduleName}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <TextField
            fullWidth
            label="Description"
            name="description"
            value={currentSection.description}
            onChange={handleInputChange}
            margin="normal"
            multiline
            rows={3}
          />
          <FormControlLabel
            control={
              <Switch
                checked={currentSection.isActive}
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

export default Section;
