// import React, { useEffect, useState } from 'react';
// import { useSelector, useDispatch } from 'react-redux';
// import { useParams } from 'react-router-dom';
// import {
//   Avatar, Typography, Box, Paper, CircularProgress, Stack, Chip, Divider, Tabs, Tab, useMediaQuery,
//   useTheme, Button, Dialog, DialogTitle, DialogContent, DialogActions, TextField, LinearProgress,
//   MenuItem, Select, InputLabel, FormControl, DialogContentText, List, ListItem, ListItemText, ListItemSecondaryAction
// } from '@mui/material';
// import { LocalizationProvider, DatePicker, TimePicker } from '@mui/x-date-pickers';
// import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
// import PropTypes from 'prop-types';
// import { format, parse } from 'date-fns';
// import EditIcon from '@mui/icons-material/Edit';
// import DeleteIcon from '@mui/icons-material/Delete';
// import IconButton from '@mui/material/IconButton';

// const STATUS_CHOICES = {
//   0: { text: 'Not Verified', color: 'error', icon: '❌', message: 'Your Documents are under verification. Please wait for further updates...' },
//   1: { text: 'Verified', color: 'success', icon: '✅', message: 'Your Documents are fully verified.' },
//   2: { text: 'In Progress', color: 'warning', icon: '⏳', message: 'Your Documents are In Progress. Please wait for further updates...' },
//   3: { text: 'Rejected', color: 'error', icon: '🚫', message: 'Your Documents were Rejected. Please contact support...' },
//   4: { text: 'On Hold', color: 'info', icon: '🔄', message: 'Your Documents are On Hold. Please wait for further updates...' },
// };

// const LOCATIONS = [
//   'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai',
//   'Kolkata', 'Pune', 'Ahmedabad', 'Jaipur', 'Lucknow'
// ];

// const DocumentUpload = ({ label, onUploadChange }) => {
//   const [uploaded, setUploaded] = useState(false);
//   const [file, setFile] = useState(null);
//   const [openViewDialog, setOpenViewDialog] = useState(false);

//   const handleFileChange = (e) => {
//     const selectedFile = e.target.files[0];
//     if (selectedFile && selectedFile.type === 'application/pdf') {
//       setUploaded(true);
//       setFile(selectedFile);
//       onUploadChange?.(label, true, selectedFile);
//     } else {
//       alert('Please upload a valid PDF file.');
//     }
//   };

//   const handleDelete = () => {
//     setUploaded(false);
//     setFile(null);
//     onUploadChange?.(label, false, null);
//   };

//   const handleView = () => {
//     setOpenViewDialog(true);
//   };

//   const handleCloseViewDialog = () => {
//     setOpenViewDialog(false);
//   };

//   return (
//     <Paper elevation={2} sx={{ p: 2, borderRadius: 2, mb: 2 }}>
//       <Typography variant="subtitle1" fontWeight="bold" gutterBottom>{label}</Typography>
//       {uploaded ? (
//         <Box display="flex" alignItems="center" gap={2}>
//           <Typography variant="body2" color="success.main" fontWeight="bold">✅ Document uploaded</Typography>
//           <Button variant="outlined" color="error" size="small" onClick={handleDelete}>Delete</Button>
//           <Button variant="outlined" size="small" onClick={handleView}>View</Button>
//         </Box>
//       ) : (
//         <Box mt={1}>
//           <Button component="label" variant="contained" size="small">
//             Upload
//             <input type="file" hidden accept="application/pdf" onChange={handleFileChange} />
//           </Button>
//         </Box>
//       )}
//       <Dialog open={openViewDialog} onClose={handleCloseViewDialog} maxWidth="md" fullWidth>
//         <DialogTitle>View {label}</DialogTitle>
//         <DialogContent>
//           {file ? (
//             <embed
//               src={URL.createObjectURL(file)}
//               type="application/pdf"
//               width="100%"
//               height="500px"
//             />
//           ) : (
//             <DialogContentText>No file available to view.</DialogContentText>
//           )}
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={handleCloseViewDialog}>Close</Button>
//         </DialogActions>
//       </Dialog>
//     </Paper>
//   );
// };
// DocumentUpload.propTypes = { label: PropTypes.string.isRequired, onUploadChange: PropTypes.func };

// const TabPanel = ({ children, value, index }) => value === index ? <Box sx={{ pt: 2 }}>{children}</Box> : null;
// TabPanel.propTypes = { children: PropTypes.node, index: PropTypes.number.isRequired, value: PropTypes.number.isRequired };

// const ProfileField = ({ label, value }) => (
//   <Box mb={2} px={2}>
//     <Typography variant="subtitle2" color="text.secondary" sx={{ fontWeight: 700, letterSpacing: 0.7, textTransform: 'uppercase' }} gutterBottom>
//       {label}
//     </Typography>
//     <Typography variant="body1" sx={{ wordBreak: 'break-word', fontSize: '1.05rem', color: '#444', fontWeight: 500 }}>
//       {value || 'N/A'}
//     </Typography>
//   </Box>
// );
// ProfileField.propTypes = { label: PropTypes.string.isRequired, value: PropTypes.any };

// const UserProfile = () => {
//   const theme = useTheme();
//   const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
//   const dispatch = useDispatch();
//   const { id } = useParams();
//   const { userData: user, loading, error } = useSelector((state) => state.user);
//   console.log("user", user);

//   const [tabValue, setTabValue] = useState(0);
//   const [openEditModal, setOpenEditModal] = useState(false);
//   const [openContactEditModal, setOpenContactEditModal] = useState(false);
//   const [openQualificationEditModal, setOpenQualificationEditModal] = useState(false);
//   const [openAvailabilityEditModal, setOpenAvailabilityEditModal] = useState(false);
//   const [openExperienceEditModal, setOpenExperienceEditModal] = useState(false);
//   const [editedUser, setEditedUser] = useState({});
//   const [editedContact, setEditedContact] = useState({});
//   const [editedQualification, setEditedQualification] = useState({});
//   const [editedAvailability, setEditedAvailability] = useState({
//     preferredLocation: '',
//     preferredDays: [],
//     startTime: null,
//     endTime: null
//   });
//   const [editedExperience, setEditedExperience] = useState([]);
//   const [currentExperience, setCurrentExperience] = useState({
//     position: '',
//     hospital: '',
//     startDate: null,
//     endDate: null,
//     description: ''
//   });
//   const [editingIndex, setEditingIndex] = useState(null);
//   const [experienceErrors, setExperienceErrors] = useState({});
//   const [documentUploads, setDocumentUploads] = useState({
//     'Upload Profile': { uploaded: false, file: null },
//     'Certification': { uploaded: false, file: null },
//     'Registration Number': { uploaded: false, file: null },
//     'Other Documents': { uploaded: false, file: null }
//   });
//   const [primaryErrors, setPrimaryErrors] = useState({});
//   const [contactErrors, setContactErrors] = useState({});
//   const [qualificationErrors, setQualificationErrors] = useState({});
//   const [availabilityErrors, setAvailabilityErrors] = useState({});
//   const [countryCode, setCountryCode] = useState('+91');

//   useEffect(() => {
//     if (id) {
//       // dispatch(fetchUserById(id));
//     }
//   }, [dispatch, id]);

//   useEffect(() => {
//     if (user) {
//       setEditedUser({
//         firstname: user.firstname || '',
//         middlename: user.middlename || '',
//         lastname: user.lastname || '',
//         gender: user.gender || '',
//         dob: user.dob || '',
//         maritalStatus: user.maritalStatus || '',
//         bloodGroup: user.bloodGroup || '',
//         physicallyHandicapped: user.physicallyHandicapped || false,
//         nationality: user.nationality || ''
//       });

//       setEditedContact({
//         email: user.email || '',
//         personalEmail: user.personalEmail || '',
//         mobile: user.mobile || '',
//         workNumber: user.workNumber || '',
//         residenceNumber: user.residenceNumber || ''
//       });

//       setEditedQualification({
//         medicalDegree: user.medicalDegree || '',
//         medicalCollege: user.medicalCollege || '',
//         graduationYear: user.graduationYear || '',
//         specialization: user.specialization || '',
//         fellowship: user.fellowship || '',
//         medicalLicenseNumber: user.medicalLicenseNumber || '',
//         boardCertifications: user.boardCertifications || '',
//         yearsOfPractice: user.yearsOfPractice || '',
//         hospitalAffiliations: user.hospitalAffiliations || '',
//         consultationFee: user.consultationFee || '',
//         professionalBio: user.professionalBio || '',
//         experienceDetails: user.experienceDetails || ''
//       });

//       setEditedExperience(user.experience || []);

//       let startTime = null;
//       let endTime = null;
//       if (user.preferredTime) {
//         const [start, end] = user.preferredTime.split('-');
//         startTime = parse(start, 'HH:mm', new Date());
//         endTime = parse(end, 'HH:mm', new Date());
//       }

//       setEditedAvailability({
//         preferredLocation: user.preferredLocation || '',
//         preferredDays: user.preferredDays || [],
//         startTime,
//         endTime
//       });
//     }
//   }, [user]);

//   const handleFieldChange = (field, value) => setEditedUser((prev) => ({ ...prev, [field]: value }));
//   const handleContactFieldChange = (field, value) => setEditedContact((prev) => ({ ...prev, [field]: value }));
//   const handleQualificationFieldChange = (field, value) => setEditedQualification((prev) => ({ ...prev, [field]: value }));

//   const handleDocumentUpload = (documentName, isUploaded, file) => {
//     setDocumentUploads(prev => ({
//       ...prev,
//       [documentName]: { uploaded: isUploaded, file }
//     }));
//   };

//   const handleExperienceFieldChange = (field, value) => {
//     setCurrentExperience(prev => ({ ...prev, [field]: value }));
//   };

//   const handleEditExperience = (index) => {
//     setCurrentExperience(editedExperience[index]);
//     setEditingIndex(index);
//     setOpenExperienceEditModal(true);
//   };

//   const handleDeleteExperience = (index) => {
//     setEditedExperience(prev => prev.filter((_, i) => i !== index));
//   };

//   const handleExperienceDialogClose = () => {
//     setOpenExperienceEditModal(false);
//     setCurrentExperience({
//       position: '',
//       hospital: '',
//       startDate: null,
//       endDate: null,
//       description: ''
//     });
//     setEditingIndex(null);
//     setExperienceErrors({});
//   };

//   const validateExperienceDetails = () => {
//     const errors = {};
//     if (!currentExperience.position?.trim()) {
//       errors.position = 'Position is required';
//     }
//     if (!currentExperience.hospital?.trim()) {
//       errors.hospital = 'Hospital/Organization is required';
//     }
//     if (!currentExperience.startDate) {
//       errors.startDate = 'Start Date is required';
//     }
//     if (currentExperience.endDate && currentExperience.startDate && currentExperience.endDate < currentExperience.startDate) {
//       errors.endDate = 'End Date must be after Start Date';
//     }
//     if (currentExperience.description && currentExperience.description.length > 500) {
//       errors.description = 'Description must not exceed 500 characters';
//     }
//     return errors;
//   };

//   const handleExperienceSubmit = () => {
//     const errors = validateExperienceDetails();
//     setExperienceErrors(errors);

//     if (Object.keys(errors).length === 0) {
//       const formattedExperience = {
//         ...currentExperience,
//         startDate: format(currentExperience.startDate, 'yyyy-MM-dd'),
//         endDate: currentExperience.endDate ? format(currentExperience.endDate, 'yyyy-MM-dd') : 'Present'
//       };

//       if (editingIndex !== null) {
//         setEditedExperience(prev => {
//           const newExperience = [...prev];
//           newExperience[editingIndex] = formattedExperience;
//           return newExperience;
//         });
//       } else {
//         setEditedExperience(prev => [...prev, formattedExperience]);
//       }

//       // dispatch(updateUserExperience(id, editedExperience));
//       handleExperienceDialogClose();
//     }
//   };

//   const validatePrimaryDetails = () => {
//     const errors = {};
//     if (!editedUser.firstname?.trim()) errors.firstname = 'First Name is required';
//     if (!editedUser.lastname?.trim()) errors.lastname = 'Last Name is required';
//     if (editedUser.gender && !['Male', 'Female', 'Other'].includes(editedUser.gender)) {
//       errors.gender = 'Gender must be Male, Female, or Other';
//     }
//     if (editedUser.dob && !/^\d{4}-\d{2}-\d{2}$/.test(editedUser.dob)) {
//       errors.dob = 'Date of Birth must be in YYYY-MM-DD format';
//     }
//     if (editedUser.maritalStatus && !['Single', 'Married', 'Divorced', 'Widowed'].includes(editedUser.maritalStatus)) {
//       errors.maritalStatus = 'Invalid marital status';
//     }
//     if (editedUser.bloodGroup && !['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].includes(editedUser.bloodGroup)) {
//       errors.bloodGroup = 'Invalid blood group';
//     }
//     if (editedUser.nationality && !/^[A-Za-z\s]+$/.test(editedUser.nationality)) {
//       errors.nationality = 'Nationality must contain only letters and spaces';
//     }
//     return errors;
//   };

//   const validateContactDetails = () => {
//     const errors = {};
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     const phoneRegex = /^\d{10}$/;

//     if (!editedContact.email?.trim()) {
//       errors.email = 'Work Email is required';
//     } else if (!emailRegex.test(editedContact.email)) {
//       errors.email = 'Invalid email format';
//     }

//     if (editedContact.personalEmail && !emailRegex.test(editedContact.personalEmail)) {
//       errors.personalEmail = 'Invalid personal email format';
//     } else if (editedContact.personalEmail && editedContact.email === editedContact.personalEmail) {
//       errors.personalEmail = 'Personal Email must be different from Work Email';
//     }

//     if (editedContact.mobile && !phoneRegex.test(editedContact.mobile)) {
//       errors.mobile = 'Mobile Number must be 10 digits';
//     }

//     if (editedContact.workNumber && !phoneRegex.test(editedContact.workNumber)) {
//       errors.workNumber = 'Work Number must be 10 digits';
//     }

//     if (editedContact.residenceNumber && !phoneRegex.test(editedContact.residenceNumber)) {
//       errors.residenceNumber = 'Residence Number must be 10 digits';
//     }

//     return errors;
//   };

//   const validateQualificationDetails = () => {
//     const errors = {};

//     if (editedQualification.graduationYear && !/^\d{4}$/.test(editedQualification.graduationYear)) {
//       errors.graduationYear = 'Graduation Year must be a 4-digit year';
//     }

//     if (editedQualification.medicalLicenseNumber && !/^[A-Z0-9-]+$/i.test(editedQualification.medicalLicenseNumber)) {
//       errors.medicalLicenseNumber = ' License Number should contain only letters, numbers, and hyphens';
//     }

//     if (editedQualification.yearsOfPractice && (isNaN(editedQualification.yearsOfPractice) || editedQualification.yearsOfPractice < 0)) {
//       errors.yearsOfPractice = 'Years of Practice must be a positive number';
//     }

//     if (editedQualification.consultationFee && (isNaN(editedQualification.consultationFee) || editedQualification.consultationFee < 0)) {
//       errors.consultationFee = 'Consultation Fee must be a positive number';
//     }

//     if (editedQualification.experienceDetails && editedQualification.experienceDetails.length > 1000) {
//       errors.experienceDetails = 'Experience Details must not exceed 1000 characters';
//     }

//     return errors;
//   };

//   const validateAvailabilityDetails = () => {
//     const errors = {};
//     if (!editedAvailability.preferredLocation) {
//       errors.preferredLocation = 'Preferred Location is required';
//     } else if (!LOCATIONS.includes(editedAvailability.preferredLocation)) {
//       errors.preferredLocation = 'Please select a valid location from the list';
//     }

//     if (!editedAvailability.preferredDays?.length) {
//       errors.preferredDays = 'At least one day must be selected';
//     }

//     if (!editedAvailability.startTime) {
//       errors.startTime = 'Start Time is required';
//     }

//     if (!editedAvailability.endTime) {
//       errors.endTime = 'End Time is required';
//     } else if (editedAvailability.startTime && editedAvailability.endTime && editedAvailability.startTime >= editedAvailability.endTime) {
//       errors.endTime = 'End Time must be after Start Time';
//     }

//     return errors;
//   };

//   const calculateProfileCompletion = () => {
//     if (!user) return 0;

//     const currentUser = openEditModal ? { ...user, ...editedUser } : user;
//     const currentContact = openContactEditModal ? { ...user, ...editedContact } : user;
//     const currentQualification = openQualificationEditModal ? { ...user, ...editedQualification } : user;
//     const currentAvailability = openAvailabilityEditModal
//       ? {
//           ...user,
//           preferredLocation: editedAvailability.preferredLocation,
//           preferredDays: editedAvailability.preferredDays,
//           preferredTime: editedAvailability.startTime && editedAvailability.endTime
//             ? `${format(editedAvailability.startTime, 'HH:mm')}-${format(editedAvailability.endTime, 'HH:mm')}`
//             : user.preferredTime
//         }
//       : user;

//     const mergedData = { ...currentUser, ...currentContact, ...currentQualification, ...currentAvailability };

//     const basicFields = [
//       mergedData.firstname, mergedData.lastname, mergedData.email, mergedData.gender,
//       mergedData.dob, mergedData.maritalStatus, mergedData.bloodGroup, mergedData.nationality,
//       mergedData.personalEmail, mergedData.mobile, mergedData.workNumber, mergedData.residenceNumber
//     ];

//     const qualificationFields = [
//       mergedData.medicalDegree, mergedData.medicalCollege, mergedData.graduationYear,
//       mergedData.specialization, mergedData.medicalLicenseNumber, mergedData.yearsOfPractice,
//       mergedData.professionalBio, mergedData.experienceDetails
//     ];

//     const availabilityFields = [
//       mergedData.preferredLocation, mergedData.preferredDays?.length ? 'filled' : '', mergedData.preferredTime
//     ];

//     const experienceFields = editedExperience.length > 0 ? ['filled'] : [];

//     const filledBasicFields = basicFields.filter(field => field && field.toString().trim() !== '').length;
//     const filledQualificationFields = qualificationFields.filter(field => field && field.toString().trim() !== '').length;
//     const filledAvailabilityFields = availabilityFields.filter(field => field && field.toString().trim() !== '').length;
//     const filledExperienceFields = experienceFields.length;
//     const uploadedDocuments = Object.values(documentUploads).filter(doc => doc.uploaded).length;

//     const basicProgress = (filledBasicFields / basicFields.length) * 35;
//     const qualificationProgress = (filledQualificationFields / qualificationFields.length) * 25;
//     const availabilityProgress = (filledAvailabilityFields / availabilityFields.length) * 15;
//     const experienceProgress = (filledExperienceFields / 1) * 10;
//     const documentProgress = (uploadedDocuments / 4) * 15;

//     return Math.round(basicProgress + qualificationProgress + availabilityProgress + experienceProgress + documentProgress);
//   };

//   const profileCompletion = calculateProfileCompletion();

//   const status = user?.status ?? 0;
//   const statusInfo = STATUS_CHOICES[status] || STATUS_CHOICES[0];
//   const initials = `${user?.firstname?.[0] || ''}${user?.lastname?.[0] || ''}`.toUpperCase();
//   const isVerified = status === 1; // Determine if the user is verified

//   const handlePrimarySubmit = () => {
//     const errors = validatePrimaryDetails();
//     setPrimaryErrors(errors);

//     if (Object.keys(errors).length === 0) {
//       // dispatch(updateUserPrimary(id, editedUser));
//       setOpenEditModal(false);
//       setPrimaryErrors({});
//     }
//   };

//   const handleContactSubmit = () => {
//     const errors = validateContactDetails();
//     setContactErrors(errors);

//     if (Object.keys(errors).length === 0) {
//       // dispatch(updateUserContact(id, { ...editedContact, mobile: `${countryCode}${editedContact.mobile}` }));
//       setOpenContactEditModal(false);
//       setContactErrors({});
//       setCountryCode('+91');
//     }
//   };

//   const handleQualificationSubmit = () => {
//     const errors = validateQualificationDetails();
//     setQualificationErrors(errors);

//     if (Object.keys(errors).length === 0) {
//       // dispatch(updateUserQualifications(id, editedQualification));
//       setOpenQualificationEditModal(false);
//       setQualificationErrors({});
//     }
//   };

//   const handleAvailabilitySubmit = () => {
//     const errors = validateAvailabilityDetails();
//     setAvailabilityErrors(errors);

//     if (Object.keys(errors).length === 0) {
//       // dispatch(updateUserAvailability(id, {
//       //   preferredLocation: editedAvailability.preferredLocation,
//       //   preferredDays: editedAvailability.preferredDays,
//       //   preferredTime: `${format(editedAvailability.startTime, 'HH:mm')}-${format(editedAvailability.endTime, 'HH:mm')}`
//       // }));
//       setOpenAvailabilityEditModal(false);
//       setAvailabilityErrors({});
//     }
//   };

//   if (loading) return <Box textAlign="center" mt={15}><CircularProgress size={60} thickness={5} /></Box>;
//   if (error) return <Typography color="error" textAlign="center" mt={15} variant="h6">{error}</Typography>;
//   if (!user) return <Typography textAlign="center" mt={15} variant="h6" color="text.secondary">User not found.</Typography>;

//   return (
//     <LocalizationProvider dateAdapter={AdapterDateFns}>
//       <Box px={isMobile ? 1 : 2} pb={2}>
//         <Paper elevation={isMobile ? 3 : 10} sx={{ borderRadius: isMobile ? 3 : 5, p: isMobile ? 2 : 5, mb: 3 }}>
//           <Stack direction={isMobile ? 'column' : 'row'} spacing={isMobile ? 2 : 4} alignItems={isMobile ? 'flex-start' : 'center'} mb={isMobile ? 2 : 4} sx={{ borderBottom: '2px solid #eee', pb: isMobile ? 2 : 3 }}>
//             <Avatar sx={{ bgcolor: '#1565c0', width: isMobile ? 60 : 100, height: isMobile ? 60 : 100, fontSize: isMobile ? 24 : 40, fontWeight: 700 }}>{initials || '?'}</Avatar>
//             <Box flexGrow={1}>
//               <Typography variant={isMobile ? 'h5' : 'h3'} fontWeight={900}>{user.firstname} {user.lastname}</Typography>
//               <Typography variant="body1" color="text.secondary">Username: {user.username}</Typography>
//               <Typography variant="body1" color="text.secondary">Email: {user.email}</Typography>
//               <Typography variant="body1" color="text.secondary">Gender: {user.gender}</Typography>
//             </Box>
//             {!isMobile && <Chip label={`${statusInfo.icon} ${statusInfo.text}`} color={statusInfo.color} variant="outlined" sx={{ fontWeight: 700, fontSize: '1.1rem', borderWidth: 2, borderRadius: 2, px: 2, py: 0.5 }} />}
//           </Stack>
//           <Box p={isMobile ? 2 : 4} sx={{ bgcolor: '#dcedc8', borderRadius: 3, textAlign: 'center' }}>
//             <Typography variant="body1" sx={{ fontWeight: 700, color: '#2e7d32', fontSize: isMobile ? '0.9rem' : '1.15rem' }}>{statusInfo.message}</Typography>
//           </Box>
//         </Paper>

//         <Paper elevation={2} sx={{ borderRadius: 2 }}>
//           <Box display="flex" alignItems="center" justifyContent="space-between" p={2}>
//             <Tabs value={tabValue} onChange={(_, val) => setTabValue(val)} variant="scrollable" scrollButtons="auto" allowScrollButtonsMobile>
//               <Tab label="Basic Details" />
//               <Tab label="Qualifications" />
//               <Tab label="Availability" />
//               <Tab label="Document" />
//             </Tabs>

//             <Box display="flex" alignItems="center" gap={2} minWidth={isMobile ? 200 : 300}>
//               <Typography variant="body2" color="text.secondary" fontWeight={600}>
//                 Profile Completion
//               </Typography>
//               <Box display="flex" alignItems="center" gap={1} flex={1}>
//                 <LinearProgress
//                   variant="determinate"
//                   value={profileCompletion}
//                   sx={{
//                     flex: 1,
//                     height: 8,
//                     borderRadius: 4,
//                     backgroundColor: '#e0e0e0',
//                     '& .MuiLinearProgress-bar': {
//                       borderRadius: 4,
//                       backgroundColor: profileCompletion >= 80 ? '#4caf50' : profileCompletion >= 50 ? '#ff9800' : '#f44336'
//                     }
//                   }}
//                 />
//                 <Typography variant="body2" fontWeight={700} color={profileCompletion >= 80 ? 'success.main' : profileCompletion >= 50 ? 'warning.main' : 'error.main'}>
//                   {profileCompletion}%
//                 </Typography>
//               </Box>
//             </Box>
//           </Box>
//         </Paper>

//         <Box display="flex" flexDirection="column" gap={4}>
//           <TabPanel value={tabValue} index={0}>
//             <Box display="flex" flexDirection={isMobile ? 'column' : 'row'} gap={4}>
//               <Paper elevation={3} sx={{ flex: 1, p: 3, borderRadius: 3 }}>
//                 <Box display="flex" justifyContent="space-between" alignItems="center">
//                   <Typography variant="h6" fontWeight={700}>Primary Details</Typography>
//                   {!isVerified && (
//                     <IconButton size="small" onClick={() => setOpenEditModal(true)}>
//                       <EditIcon fontSize="small" />
//                     </IconButton>
//                   )}
//                 </Box>
//                 <Divider sx={{ mb: 2 }} />
//                 <Box display="flex" flexWrap="wrap">
//                   <Box width="50%"><ProfileField label="First Name" value={user.firstname} /></Box>
//                   <Box width="50%"><ProfileField label="Middle Name" value={user.middlename || '-Not Set-'} /></Box>
//                   <Box width="50%"><ProfileField label="Last Name" value={user.lastname} /></Box>
//                   <Box width="50%"><ProfileField label="Display Name" value={`${user.firstname} ${user.lastname}`} /></Box>
//                   <Box width="50%"><ProfileField label="Gender" value={user.gender} /></Box>
//                   <Box width="50%"><ProfileField label="Date of Birth" value={user.dob || '-Not Set-'} /></Box>
//                   <Box width="50%"><ProfileField label="Marital Status" value={user.maritalStatus || '-Not Set-'} /></Box>
//                   <Box width="50%"><ProfileField label="Blood Group" value={user.bloodGroup || '-Not Set-'} /></Box>
//                   <Box width="50%"><ProfileField label="Physically Handicapped" value={user.physicallyHandicapped ? 'Yes' : 'No'} /></Box>
//                   <Box width="50%"><ProfileField label="Nationality" value={user.nationality || '-Not Set-'} /></Box>
//                 </Box>
//               </Paper>

//               <Paper elevation={3} sx={{ flex: 1, p: 3, borderRadius: 3 }}>
//                 <Box display="flex" justifyContent="space-between" alignItems="center">
//                   <Typography variant="h6" fontWeight={700}>Contact Details</Typography>
//                   {!isVerified && (
//                     <IconButton size="small" onClick={() => setOpenContactEditModal(true)}>
//                       <EditIcon fontSize="small" />
//                     </IconButton>
//                   )}
//                 </Box>
//                 <Divider sx={{ mb: 2 }} />
//                 <Box display="flex" flexWrap="wrap">
//                   <Box width="50%"><ProfileField label="Work Email" value={user.email} /></Box>
//                   <Box width="50%"><ProfileField label="Personal Email" value={user.personalEmail || '-Not Set-'} /></Box>
//                   <Box width="50%"><ProfileField label="Mobile Number" value={user.mobile || '-Not Set-'} /></Box>
//                   <Box width="50%"><ProfileField label="Work Number" value={user.workNumber || '-Not Set-'} /></Box>
//                   <Box width="50%"><ProfileField label="Residence Number" value={user.residenceNumber || '-Not Set-'} /></Box>
//                 </Box>
//               </Paper>
//             </Box>
//           </TabPanel>

//           <TabPanel value={tabValue} index={1}>
//             <Box display="flex" flexDirection={isMobile ? 'column' : 'row'} gap={4}>
//               <Paper elevation={3} sx={{ p: 3, borderRadius: 3, width: '100%' }}>
//                 <Box display="flex" justifyContent="space-between" alignItems="center">
//                   <Typography variant="h6" fontWeight={700}>Qualification Details</Typography>
//                   {!isVerified && (
//                     <IconButton size="small" onClick={() => setOpenQualificationEditModal(true)}>
//                       <EditIcon fontSize="small" />
//                     </IconButton>
//                   )}
//                 </Box>
//                 <Divider sx={{ mb: 2 }} />
//                 <Box display="flex" flexWrap="wrap">
//                   <Box width={isMobile ? "100%" : "33.33%"}><ProfileField label="Degree" value={user.medicalDegree || '-Not Set-'} /></Box>
//                   <Box width={isMobile ? "100%" : "33.33%"}><ProfileField label="College" value={user.medicalCollege || '-Not Set-'} /></Box>
//                   <Box width={isMobile ? "100%" : "33.33%"}><ProfileField label="Graduation Year" value={user.graduationYear || '-Not Set-'} /></Box>
//                   <Box width={isMobile ? "100%" : "33.33%"}><ProfileField label="Specialization" value={user.specialization || '-Not Set-'} /></Box>
//                   <Box width={isMobile ? "100%" : "33.33%"}><ProfileField label="Fellowship" value={user.fellowship || '-Not Set-'} /></Box>
//                   <Box width={isMobile ? "100%" : "33.33%"}><ProfileField label="License No." value={user.medicalLicenseNumber || '-Not Set-'} /></Box>
//                   <Box width={isMobile ? "100%" : "33.33%"}><ProfileField label="Years of Practice" value={user.yearsOfPractice ? `${user.yearsOfPractice} years` : '-Not Set-'} /></Box>
//                   <Box width={isMobile ? "100%" : "33.33%"}><ProfileField label="Consultation Fee (per day)" value={user.consultationFee ? `₹${user.consultationFee}` : '-Not Set-'} /></Box>
//                   <Box width={isMobile ? "100%" : "33.33%"}><ProfileField label="Board Certifications" value={user.boardCertifications || '-Not Set-'} /></Box>
//                   <Box width="100%"><ProfileField label="Hospital Affiliations" value={user.hospitalAffiliations || '-Not Set-'} /></Box>
//                   <Box width="100%"><ProfileField label="Professional Bio" value={user.professionalBio || '-Not Set-'} /></Box>
//                 </Box>
//               </Paper>

//               <Paper elevation={3} sx={{ p: 3, borderRadius: 3, width: '100%' }}>
//                 <Box display="flex" justifyContent="space-between" alignItems="center">
//                   <Typography variant="h6" fontWeight={700}>Experience Details</Typography>
//                   {!isVerified && (
//                     <Button variant="contained" size="small" onClick={() => setOpenExperienceEditModal(true)}>
//                       Add Experience
//                     </Button>
//                   )}
//                 </Box>
//                 <Divider sx={{ mb: 2 }} />
//                 {editedExperience.length > 0 ? (
//                   <List>
//                     {editedExperience.map((exp, index) => (
//                       <ListItem key={index} divider>
//                         <ListItemText
//                           primary={`${exp.position} at ${exp.hospital}`}
//                           secondary={
//                             <>
//                               <Typography variant="body2" color="text.secondary">
//                                 {`${exp.startDate} - ${exp.endDate}`}
//                               </Typography>
//                               <Typography variant="body2" color="text.secondary">
//                                 {exp.description || 'No description provided'}
//                               </Typography>
//                             </>
//                           }
//                         />
//                         {!isVerified && (
//                           <ListItemSecondaryAction>
//                             <IconButton edge="end" onClick={() => handleEditExperience(index)}>
//                               <EditIcon />
//                             </IconButton>
//                             <IconButton edge="end" onClick={() => handleDeleteExperience(index)}>
//                               <DeleteIcon />
//                             </IconButton>
//                           </ListItemSecondaryAction>
//                         )}
//                       </ListItem>
//                     ))}
//                   </List>
//                 ) : (
//                   <Typography variant="body1" color="text.secondary">No experience details added yet.</Typography>
//                 )}
//               </Paper>
//             </Box>
//           </TabPanel>

//           <TabPanel value={tabValue} index={2}>
//             <Box display="flex" flexDirection={isMobile ? 'column' : 'row'} gap={4}>
//               <Paper elevation={3} sx={{ flex: 1, p: 3, borderRadius: 3 }}>
//                 <Box display="flex" justifyContent="space-between" alignItems="center">
//                   <Typography variant="h6" fontWeight={700}>Availability Details</Typography>
//                   {!isVerified && (
//                     <IconButton size="small" onClick={() => setOpenAvailabilityEditModal(true)}>
//                       <EditIcon fontSize="small" />
//                     </IconButton>
//                   )}
//                 </Box>
//                 <Divider sx={{ mb: 2 }} />
//                 <Box display="flex" flexWrap="wrap">
//                   <Box width={isMobile ? "100%" : "33.33%"}>
//                     <ProfileField label="Preferred Location" value={user.preferredLocation || '-Not Set-'} />
//                   </Box>
//                   <Box width={isMobile ? "100%" : "33.33%"}>
//                     <ProfileField
//                       label="Preferred Days"
//                       value={user.preferredDays?.length ? user.preferredDays.join(', ') : '-Not Set-'}
//                     />
//                   </Box>
//                   <Box width={isMobile ? "100%" : "33.33%"}>
//                     <ProfileField label="Preferred Time" value={user.preferredTime || '-Not Set-'} />
//                   </Box>
//                 </Box>
//               </Paper>
//             </Box>
//           </TabPanel>

//           <TabPanel value={tabValue} index={3}>
//             <Typography variant="h6" fontWeight={700} gutterBottom>Upload Required Documents</Typography>
//             <Divider sx={{ mb: 2 }} />
//             <Box display="grid" gridTemplateColumns={isMobile ? '1fr' : 'repeat(2, 1fr)'} gap={2}>
//               <DocumentUpload label="Aadhar Card" onUploadChange={handleDocumentUpload} />
//               <DocumentUpload label="PAN Card" onUploadChange={handleDocumentUpload} />
//               <DocumentUpload label="Passport Photo" onUploadChange={handleDocumentUpload} />
//               <DocumentUpload label="Signature" onUploadChange={handleDocumentUpload} />
//             </Box>
//           </TabPanel>
//         </Box>

//         <Dialog open={openEditModal} onClose={() => {
//           setOpenEditModal(false);
//           setPrimaryErrors({});
//         }} maxWidth="sm" fullWidth>
//           <DialogTitle>Edit Primary Details</DialogTitle>
//           <DialogContent dividers>
//             <Box display="flex" flexWrap="wrap" gap={2}>
//               <TextField
//                 fullWidth
//                 label="First Name"
//                 value={editedUser.firstname}
//                 onChange={(e) => handleFieldChange('firstname', e.target.value)}
//                 error={!!primaryErrors.firstname}
//                 helperText={primaryErrors.firstname}
//                 required
//               />
//               <TextField
//                 fullWidth
//                 label="Middle Name"
//                 value={editedUser.middlename}
//                 onChange={(e) => handleFieldChange('middlename', e.target.value)}
//               />
//               <TextField
//                 fullWidth
//                 label="Last Name"
//                 value={editedUser.lastname}
//                 onChange={(e) => handleFieldChange('lastname', e.target.value)}
//                 error={!!primaryErrors.lastname}
//                 helperText={primaryErrors.lastname}
//                 required
//               />
//               <FormControl fullWidth error={!!primaryErrors.gender}>
//                 <InputLabel>Gender</InputLabel>
//                 <Select
//                   value={editedUser.gender}
//                   label="Gender"
//                   onChange={(e) => handleFieldChange('gender', e.target.value)}
//                 >
//                   <MenuItem value="">None</MenuItem>
//                   <MenuItem value="Male">Male</MenuItem>
//                   <MenuItem value="Female">Female</MenuItem>
//                   <MenuItem value="Other">Other</MenuItem>
//                 </Select>
//                 {primaryErrors.gender && <Typography variant="caption" color="error">{primaryErrors.gender}</Typography>}
//               </FormControl>
//               <DatePicker
//                 label="Date of Birth"
//                 value={editedUser.dob ? new Date(editedUser.dob) : null}
//                 onChange={(newValue) => {
//                   handleFieldChange('dob', newValue ? format(newValue, 'yyyy-MM-dd') : '');
//                 }}
//                 slotProps={{
//                   textField: {
//                     fullWidth: true,
//                     error: !!primaryErrors.dob,
//                     helperText: primaryErrors.dob || "Select date (YYYY-MM-DD)"
//                   }
//                 }}
//               />
//               <FormControl fullWidth error={!!primaryErrors.maritalStatus}>
//                 <InputLabel>Marital Status</InputLabel>
//                 <Select
//                   value={editedUser.maritalStatus}
//                   label="Marital Status"
//                   onChange={(e) => handleFieldChange('maritalStatus', e.target.value)}
//                 >
//                   <MenuItem value="">None</MenuItem>
//                   <MenuItem value="Single">Single</MenuItem>
//                   <MenuItem value="Married">Married</MenuItem>
//                   <MenuItem value="Divorced">Divorced</MenuItem>
//                   <MenuItem value="Widowed">Widowed</MenuItem>
//                 </Select>
//                 {primaryErrors.maritalStatus && <Typography variant="caption" color="error">{primaryErrors.maritalStatus}</Typography>}
//               </FormControl>
//               <FormControl fullWidth error={!!primaryErrors.bloodGroup}>
//                 <InputLabel>Blood Group</InputLabel>
//                 <Select
//                   value={editedUser.bloodGroup}
//                   label="Blood Group"
//                   onChange={(e) => handleFieldChange('bloodGroup', e.target.value)}
//                 >
//                   <MenuItem value="">None</MenuItem>
//                   <MenuItem value="A+">A+</MenuItem>
//                   <MenuItem value="A-">A-</MenuItem>
//                   <MenuItem value="B+">B+</MenuItem>
//                   <MenuItem value="B-">B-</MenuItem>
//                   <MenuItem value="AB+">AB+</MenuItem>
//                   <MenuItem value="AB-">AB-</MenuItem>
//                   <MenuItem value="O+">O+</MenuItem>
//                   <MenuItem value="O-">O-</MenuItem>
//                 </Select>
//                 {primaryErrors.bloodGroup && <Typography variant="caption" color="error">{primaryErrors.bloodGroup}</Typography>}
//               </FormControl>
//               <TextField
//                 fullWidth
//                 label="Nationality"
//                 value={editedUser.nationality}
//                 onChange={(e) => handleFieldChange('nationality', e.target.value)}
//                 error={!!primaryErrors.nationality}
//                 helperText={primaryErrors.nationality}
//               />
//             </Box>
//           </DialogContent>
//           <DialogActions>
//             <Button onClick={() => {
//               setOpenEditModal(false);
//               setPrimaryErrors({});
//             }} color="secondary">Cancel</Button>
//             <Button variant="contained" onClick={handlePrimarySubmit}>Save</Button>
//           </DialogActions>
//         </Dialog>

//         <Dialog open={openContactEditModal} onClose={() => {
//           setOpenContactEditModal(false);
//           setContactErrors({});
//           setCountryCode('+91');
//         }} maxWidth="sm" fullWidth>
//           <DialogTitle>Edit Contact Details</DialogTitle>
//           <DialogContent dividers>
//             <Box display="flex" flexWrap="wrap" gap={2}>
//               <TextField
//                 fullWidth
//                 label="Work Email"
//                 type="email"
//                 value={editedContact.email}
//                 onChange={(e) => handleContactFieldChange('email', e.target.value)}
//                 error={!!contactErrors.email}
//                 helperText={contactErrors.email}
//                 required
//               />
//               <TextField
//                 fullWidth
//                 label="Personal Email"
//                 type="email"
//                 value={editedContact.personalEmail}
//                 onChange={(e) => handleContactFieldChange('personalEmail', e.target.value)}
//                 error={!!contactErrors.personalEmail}
//                 helperText={contactErrors.personalEmail || "Must be different from Work Email"}
//               />
//               <Box display="flex" gap={2} width="100%">
//                 <FormControl sx={{ minWidth: 120 }} error={!!contactErrors.mobile}>
//                   <InputLabel>Country Code</InputLabel>
//                   <Select
//                     value={countryCode}
//                     label="Country Code"
//                     onChange={(e) => setCountryCode(e.target.value)}
//                   >
//                     <MenuItem value="+91">+91 (India)</MenuItem>
//                     <MenuItem value="+1">+1 (US)</MenuItem>
//                     <MenuItem value="+44">+44 (UK)</MenuItem>
//                     <MenuItem value="+61">+61 (Australia)</MenuItem>
//                   </Select>
//                 </FormControl>
//                 <TextField
//                   fullWidth
//                   label="Mobile Number"
//                   type="tel"
//                   value={editedContact.mobile}
//                   onChange={(e) => handleContactFieldChange('mobile', e.target.value)}
//                   error={!!contactErrors.mobile}
//                   helperText={contactErrors.mobile || "Enter 10 digits"}
//                 />
//               </Box>
//               <TextField
//                 fullWidth
//                 label="Work Number"
//                 type="tel"
//                 value={editedContact.workNumber}
//                 onChange={(e) => handleContactFieldChange('workNumber', e.target.value)}
//                 error={!!contactErrors.workNumber}
//                 helperText={contactErrors.workNumber || "Enter 10 digits"}
//               />
//               <TextField
//                 fullWidth
//                 label="Residence Number"
//                 type="tel"
//                 value={editedContact.residenceNumber}
//                 onChange={(e) => handleContactFieldChange('residenceNumber', e.target.value)}
//                 error={!!contactErrors.residenceNumber}
//                 helperText={contactErrors.residenceNumber || "Enter 10 digits"}
//               />
//             </Box>
//           </DialogContent>
//           <DialogActions>
//             <Button onClick={() => {
//               setOpenContactEditModal(false);
//               setContactErrors({});
//               setCountryCode('+91');
//             }} color="secondary">Cancel</Button>
//             <Button
//               variant="contained"
//               onClick={handleContactSubmit}
//               disabled={Object.keys(validateContactDetails()).length > 0}
//             >
//               Save
//             </Button>
//           </DialogActions>
//         </Dialog>

//         <Dialog open={openQualificationEditModal} onClose={() => {
//           setOpenQualificationEditModal(false);
//           setQualificationErrors({});
//         }} maxWidth="md" fullWidth>
//           <DialogTitle>Edit  Qualification Details</DialogTitle>
//           <DialogContent dividers>
//             <Box display="flex" flexWrap="wrap" gap={2}>
//               <FormControl fullWidth>
//                 <InputLabel> Degree</InputLabel>
//                 <Select
//                   value={editedQualification.medicalDegree}
//                   label="Degree"
//                   onChange={(e) => handleQualificationFieldChange('medicalDegree', e.target.value)}
//                 >
//                   <MenuItem value="">None</MenuItem>
//                   <MenuItem value="MBBS">MBBS</MenuItem>
//                   <MenuItem value="BDS">BDS</MenuItem>
//                   <MenuItem value="BAMS">BAMS</MenuItem>
//                   <MenuItem value="BHMS">BHMS</MenuItem>
//                   <MenuItem value="BUMS">BUMS</MenuItem>
//                   <MenuItem value="MD">MD</MenuItem>
//                   <MenuItem value="MS">MS</MenuItem>
//                   <MenuItem value="MDS">MDS</MenuItem>
//                   <MenuItem value="DNB">DNB</MenuItem>
//                   <MenuItem value="DM">DM</MenuItem>
//                   <MenuItem value="MCh">MCh</MenuItem>
//                   <MenuItem value="Other">Other</MenuItem>
//                 </Select>
//               </FormControl>

//               <TextField
//                 fullWidth
//                 label=" College"
//                 value={editedQualification.medicalCollege}
//                 onChange={(e) => handleQualificationFieldChange('medicalCollege', e.target.value)}
//                 placeholder="Enter  college name"
//               />

//               <TextField
//                 fullWidth
//                 label="Graduation Year"
//                 type="number"
//                 value={editedQualification.graduationYear}
//                 onChange={(e) => handleQualificationFieldChange('graduationYear', e.target.value)}
//                 error={!!qualificationErrors.graduationYear}
//                 helperText={qualificationErrors.graduationYear || "Enter 4-digit year (e.g., 2020)"}
//                 placeholder="2020"
//               />

//               <FormControl fullWidth>
//                 <InputLabel>Specialization</InputLabel>
//                 <Select
//                   value={editedQualification.specialization}
//                   label="Specialization"
//                   onChange={(e) => handleQualificationFieldChange('specialization', e.target.value)}
//                 >
//                   <MenuItem value="">None</MenuItem>
//                   <MenuItem value="General Medicine">General Medicine</MenuItem>
//                   <MenuItem value="Cardiology">Cardiology</MenuItem>
//                   <MenuItem value="Dermatology">Dermatology</MenuItem>
//                   <MenuItem value="Endocrinology">Endocrinology</MenuItem>
//                   <MenuItem value="Gastroenterology">Gastroenterology</MenuItem>
//                   <MenuItem value="General Surgery">General Surgery</MenuItem>
//                   <MenuItem value="Gynecology">Gynecology</MenuItem>
//                   <MenuItem value="Neurology">Neurology</MenuItem>
//                   <MenuItem value="Oncology">Oncology</MenuItem>
//                   <MenuItem value="Ophthalmology">Ophthalmology</MenuItem>
//                   <MenuItem value="Orthopedics">Orthopedics</MenuItem>
//                   <MenuItem value="Pediatrics">Pediatrics</MenuItem>
//                   <MenuItem value="Psychiatry">Psychiatry</MenuItem>
//                   <MenuItem value="Radiology">Radiology</MenuItem>
//                   <MenuItem value="Urology">Urology</MenuItem>
//                   <MenuItem value="ENT">ENT (Ear, Nose, Throat)</MenuItem>
//                   <MenuItem value="Anesthesiology">Anesthesiology</MenuItem>
//                   <MenuItem value="Pathology">Pathology</MenuItem>
//                   <MenuItem value="Emergency Medicine">Emergency Medicine</MenuItem>
//                   <MenuItem value="Family Medicine">Family Medicine</MenuItem>
//                   <MenuItem value="Other">Other</MenuItem>
//                 </Select>
//               </FormControl>

//               <TextField
//                 fullWidth
//                 label="Fellowship"
//                 value={editedQualification.fellowship}
//                 onChange={(e) => handleQualificationFieldChange('fellowship', e.target.value)}
//                 placeholder="e.g., Fellowship in Interventional Cardiology"
//                 helperText="Any post-graduation fellowship or super-specialty training"
//               />

//               <TextField
//                 fullWidth
//                 label=" License Number"
//                 value={editedQualification.medicalLicenseNumber}
//                 onChange={(e) => handleQualificationFieldChange('LicenseNumber', e.target.value)}
//                 error={!!qualificationErrors.medicalLicenseNumber}
//                 helperText={qualificationErrors.medicalLicenseNumber || "Enter your registration number"}
//                 placeholder="e.g., MCI-12345 or State-67890"
//               />

//               <TextField
//                 fullWidth
//                 label="Years of Practice"
//                 type="number"
//                 value={editedQualification.yearsOfPractice}
//                 onChange={(e) => handleQualificationFieldChange('yearsOfPractice', e.target.value)}
//                 error={!!qualificationErrors.yearsOfPractice}
//                 helperText={qualificationErrors.yearsOfPractice || "Total years of practice"}
//                 placeholder="5"
//               />

//               <TextField
//                 fullWidth
//                 label="Consultation Fee (₹) per day"
//                 type="number"
//                 value={editedQualification.consultationFee}
//                 onChange={(e) => handleQualificationFieldChange('consultationFee', e.target.value)}
//                 error={!!qualificationErrors.consultationFee}
//                 helperText={qualificationErrors.consultationFee || "Consultation fee in Indian Rupees"}
//                 placeholder="500"
//               />

//               <TextField
//                 fullWidth
//                 label="Board Certifications"
//                 multiline
//                 rows={2}
//                 value={editedQualification.boardCertifications}
//                 onChange={(e) => handleQualificationFieldChange('boardCertifications', e.target.value)}
//                 placeholder="e.g., American Board of Internal Medicine, Royal College of Physicians"
//                 helperText="List any board certifications or professional memberships"
//               />

//               <TextField
//                 fullWidth
//                 label="Hospital Affiliations"
//                 multiline
//                 rows={2}
//                 value={editedQualification.hospitalAffiliations}
//                 onChange={(e) => handleQualificationFieldChange('hospitalAffiliations', e.target.value)}
//                 placeholder="e.g., Apollo Hospital - Senior Consultant, Max Healthcare - Visiting Consultant"
//                 helperText="List current hospital affiliations and positions"
//               />

//               <TextField
//                 fullWidth
//                 label="Professional Bio"
//                 multiline
//                 rows={4}
//                 value={editedQualification.professionalBio}
//                 onChange={(e) => handleQualificationFieldChange('professionalBio', e.target.value)}
//                 error={!!qualificationErrors.professionalBio}
//                 helperText={qualificationErrors.professionalBio || "Describe yourself and your experience (max 500 chars)"}
//                 placeholder="e.g., Experienced cardiologist with over 15 years in interventional cardiology..."
//                 inputProps={{ maxLength: 500 }}
//               />
//             </Box>
//           </DialogContent>
//           <DialogActions>
//             <Button onClick={() => {
//               setOpenQualificationEditModal(false);
//               setQualificationErrors({});
//             }} color="secondary">Cancel</Button>
//             <Button
//               variant="contained"
//               onClick={handleQualificationSubmit}
//               disabled={Object.keys(validateQualificationDetails()).length > 0}
//             >
//               Save
//             </Button>
//           </DialogActions>
//         </Dialog>

//         <Dialog
//           open={openAvailabilityEditModal}
//           onClose={() => {
//             setOpenAvailabilityEditModal(false);
//             setAvailabilityErrors({});
//           }}
//           maxWidth="sm"
//           fullWidth
//         >
//           <DialogTitle>Edit Availability Details</DialogTitle>
//           <DialogContent dividers>
//             <Box display="flex" flexWrap="wrap" gap={2}>
//               <FormControl fullWidth error={!!availabilityErrors.preferredLocation}>
//                 <InputLabel>Preferred Location</InputLabel>
//                 <Select
//                   value={editedAvailability.preferredLocation}
//                   label="Preferred Location"
//                   onChange={(e) => setEditedAvailability((prev) => ({ ...prev, preferredLocation: e.target.value }))}
//                 >
//                   <MenuItem value="">None</MenuItem>
//                   {LOCATIONS.map((location) => (
//                     <MenuItem key={location} value={location}>{location}</MenuItem>
//                   ))}
//                 </Select>
//                 {availabilityErrors.preferredLocation && (
//                   <Typography variant="caption" color="error">{availabilityErrors.preferredLocation}</Typography>
//                 )}
//               </FormControl>
//               <FormControl fullWidth error={!!availabilityErrors.preferredDays}>
//                 <InputLabel>Preferred Days</InputLabel>
//                 <Select
//                   multiple
//                   value={editedAvailability.preferredDays}
//                   label="Preferred Days"
//                   onChange={(e) => setEditedAvailability((prev) => ({ ...prev, preferredDays: e.target.value }))}
//                   renderValue={(selected) => selected.join(', ')}
//                 >
//                   {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day) => (
//                     <MenuItem key={day} value={day}>
//                       {day}
//                     </MenuItem>
//                   ))}
//                 </Select>
//                 {availabilityErrors.preferredDays && (
//                   <Typography variant="caption" color="error">{availabilityErrors.preferredDays}</Typography>
//                 )}
//               </FormControl>
//               <TimePicker
//                 label="Start Time (IST)"
//                 value={editedAvailability.startTime}
//                 onChange={(newValue) => setEditedAvailability((prev) => ({ ...prev, startTime: newValue }))}
//                 slotProps={{
//                   textField: {
//                     fullWidth: true,
//                     error: !!availabilityErrors.startTime,
//                     helperText: availabilityErrors.startTime
//                   }
//                 }}
//                 ampm={true}
//                 timeZone="Asia/Kolkata"
//               />
//               <TimePicker
//                 label="End Time (IST)"
//                 value={editedAvailability.endTime}
//                 onChange={(newValue) => setEditedAvailability((prev) => ({ ...prev, endTime: newValue }))}
//                 slotProps={{
//                   textField: {
//                     fullWidth: true,
//                     error: !!availabilityErrors.endTime,
//                     helperText: availabilityErrors.endTime
//                   }
//                 }}
//                 ampm={true}
//                 timeZone="Asia/Kolkata"
//               />
//             </Box>
//           </DialogContent>
//           <DialogActions>
//             <Button
//               onClick={() => {
//                 setOpenAvailabilityEditModal(false);
//                 setAvailabilityErrors({});
//               }}
//               color="secondary"
//             >
//               Cancel
//             </Button>
//             <Button
//               variant="contained"
//               onClick={handleAvailabilitySubmit}
//               disabled={Object.keys(validateAvailabilityDetails()).length > 0}
//             >
//               Save
//             </Button>
//           </DialogActions>
//         </Dialog>

//         <Dialog
//           open={openExperienceEditModal}
//           onClose={handleExperienceDialogClose}
//           maxWidth="md"
//           fullWidth
//         >
//           <DialogTitle>{editingIndex !== null ? 'Edit Experience' : 'Add Experience'}</DialogTitle>
//           <DialogContent dividers>
//             <Box display="flex" flexWrap="wrap" gap={2}>
//               <TextField
//                 fullWidth
//                 label="Position"
//                 value={currentExperience.position}
//                 onChange={(e) => handleExperienceFieldChange('position', e.target.value)}
//                 error={!!experienceErrors.position}
//                 helperText={experienceErrors.position || 'e.g., Senior Cardiologist'}
//                 required
//               />
//               <TextField
//                 fullWidth
//                 label="Hospital/Organization"
//                 value={currentExperience.hospital}
//                 onChange={(e) => handleExperienceFieldChange('hospital', e.target.value)}
//                 error={!!experienceErrors.hospital}
//                 helperText={experienceErrors.hospital || 'e.g., Apollo Hospital'}
//                 required
//               />
//               <DatePicker
//                 label="Start Date"
//                 value={currentExperience.startDate ? new Date(currentExperience.startDate) : null}
//                 onChange={(newValue) => handleExperienceFieldChange('startDate', newValue)}
//                 slotProps={{
//                   textField: {
//                     fullWidth: true,
//                     error: !!experienceErrors.startDate,
//                     helperText: experienceErrors.startDate || 'Select start date'
//                   }
//                 }}
//               />
//               <DatePicker
//                 label="End Date"
//                 value={currentExperience.endDate && currentExperience.endDate !== 'Present' ? new Date(currentExperience.endDate) : null}
//                 onChange={(newValue) => handleExperienceFieldChange('endDate', newValue)}
//                 slotProps={{
//                   textField: {
//                     fullWidth: true,
//                     error: !!experienceErrors.endDate,
//                     helperText: experienceErrors.endDate || 'Leave blank if current position'
//                   }
//                 }}
//               />
//               <TextField
//                 fullWidth
//                 label="Description"
//                 multiline
//                 rows={4}
//                 value={currentExperience.description}
//                 onChange={(e) => handleExperienceFieldChange('description', e.target.value)}
//                 error={!!experienceErrors.description}
//                 helperText={experienceErrors.description || 'Describe your role and responsibilities (max 500 chars)'}
//                 inputProps={{ maxLength: 500 }}
//               />
//             </Box>
//           </DialogContent>
//           <DialogActions>
//             <Button onClick={handleExperienceDialogClose} color="secondary">
//               Cancel
//             </Button>
//             <Button
//               variant="contained"
//               onClick={handleExperienceSubmit}
//               disabled={Object.keys(validateExperienceDetails()).length > 0}
//             >
//               {editingIndex !== null ? 'Update' : 'Add'}
//             </Button>
//           </DialogActions>
//         </Dialog>
//       </Box>
//     </LocalizationProvider>
//   );
// };

// export default UserProfile;


import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import axios from 'axios'; // Add axios for HTTP requests
import {
  Avatar, Typography, Box, Paper, CircularProgress, Stack, Chip, Divider, Tabs, Tab, useMediaQuery,
  useTheme, Button, Dialog, DialogTitle, DialogContent, DialogActions, TextField, LinearProgress,
  MenuItem, Select, InputLabel, FormControl, DialogContentText, List, ListItem, ListItemText, ListItemSecondaryAction
} from '@mui/material';
import { LocalizationProvider, DatePicker, TimePicker } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import PropTypes from 'prop-types';
import { format, parse } from 'date-fns';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import IconButton from '@mui/material/IconButton';

const STATUS_CHOICES = {
  0: { text: 'Not Verified', color: 'error', icon: '❌', message: 'Your Documents are under verification. Please wait for further updates...' },
  1: { text: 'Verified', color: 'success', icon: '✅', message: 'Your Documents are fully verified.' },
  2: { text: 'In Progress', color: 'warning', icon: '⏳', message: 'Your Documents are In Progress. Please wait for further updates...' },
  3: { text: 'Rejected', color: 'error', icon: '🚫', message: 'Your Documents were Rejected. Please contact support...' },
  4: { text: 'On Hold', color: 'info', icon: '🔄', message: 'Your Documents are On Hold. Please wait for further updates...' },
};

const LOCATIONS = [
  'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai',
  'Kolkata', 'Pune', 'Ahmedabad', 'Jaipur', 'Lucknow'
];

const DocumentUpload = ({ label, onUploadChange }) => {
  const [uploaded, setUploaded] = useState(false);
  const [file, setFile] = useState(null);
  const [openViewDialog, setOpenViewDialog] = useState(false);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.type === 'application/pdf') {
      setUploaded(true);
      setFile(selectedFile);
      onUploadChange?.(label, true, selectedFile);
    } else {
      alert('Please upload a valid PDF file.');
    }
  };

  const handleDelete = () => {
    setUploaded(false);
    setFile(null);
    onUploadChange?.(label, false, null);
  };

  const handleView = () => {
    setOpenViewDialog(true);
  };

  const handleCloseViewDialog = () => {
    setOpenViewDialog(false);
  };

  return (
    <Paper elevation={2} sx={{ p: 2, borderRadius: 2, mb: 2 }}>
      <Typography variant="subtitle1" fontWeight="bold" gutterBottom>{label}</Typography>
      {uploaded ? (
        <Box display="flex" alignItems="center" gap={2}>
          <Typography variant="body2" color="success.main" fontWeight="bold">✅ Document uploaded</Typography>
          <Button variant="outlined" color="error" size="small" onClick={handleDelete}>Delete</Button>
          <Button variant="outlined" size="small" onClick={handleView}>View</Button>
        </Box>
      ) : (
        <Box mt={1}>
          <Button component="label" variant="contained" size="small">
            Upload
            <input type="file" hidden accept="application/pdf" onChange={handleFileChange} />
          </Button>
        </Box>
      )}
      <Dialog open={openViewDialog} onClose={handleCloseViewDialog} maxWidth="md" fullWidth>
        <DialogTitle>View {label}</DialogTitle>
        <DialogContent>
          {file ? (
            <embed
              src={URL.createObjectURL(file)}
              type="application/pdf"
              width="100%"
              height="500px"
            />
          ) : (
            <DialogContentText>No file available to view.</DialogContentText>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseViewDialog}>Close</Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
};
DocumentUpload.propTypes = { label: PropTypes.string.isRequired, onUploadChange: PropTypes.func };

const TabPanel = ({ children, value, index }) => value === index ? <Box sx={{ pt: 2 }}>{children}</Box> : null;
TabPanel.propTypes = { children: PropTypes.node, index: PropTypes.number.isRequired, value: PropTypes.number.isRequired };

const ProfileField = ({ label, value }) => (
  <Box mb={2} px={2}>
    <Typography variant="subtitle2" color="text.secondary" sx={{ fontWeight: 700, letterSpacing: 0.7, textTransform: 'uppercase' }} gutterBottom>
      {label}
    </Typography>
    <Typography variant="body1" sx={{ wordBreak: 'break-word', fontSize: '1.05rem', color: '#444', fontWeight: 500 }}>
      {value || 'N/A'}
    </Typography>
  </Box>
);
ProfileField.propTypes = { label: PropTypes.string.isRequired, value: PropTypes.any };

const UserProfile = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const dispatch = useDispatch();
  const { id } = useParams();
  const { userData: user, loading, error } = useSelector((state) => state.user);
  console.log("user", user);

  const [tabValue, setTabValue] = useState(0);
  const [openEditModal, setOpenEditModal] = useState(false);
  const [openContactEditModal, setOpenContactEditModal] = useState(false);
  const [openQualificationEditModal, setOpenQualificationEditModal] = useState(false);
  const [openAvailabilityEditModal, setOpenAvailabilityEditModal] = useState(false);
  const [openExperienceEditModal, setOpenExperienceEditModal] = useState(false);
  const [editedUser, setEditedUser] = useState({});
  const [editedContact, setEditedContact] = useState({});
  const [editedQualification, setEditedQualification] = useState({});
  const [editedAvailability, setEditedAvailability] = useState({
    preferredLocation: '',
    preferredDays: [],
    startTime: null,
    endTime: null
  });
  const [editedExperience, setEditedExperience] = useState([]);
  const [currentExperience, setCurrentExperience] = useState({
    position: '',
    hospital: '',
    startDate: null,
    endDate: null,
    description: ''
  });
  const [editingIndex, setEditingIndex] = useState(null);
  const [experienceErrors, setExperienceErrors] = useState({});
  const [documentUploads, setDocumentUploads] = useState({
    'Aadhar Card': { uploaded: false, file: null },
    'PAN Card': { uploaded: false, file: null },
    'Passport Photo': { uploaded: false, file: null },
    'Signature': { uploaded: false, file: null }
  });
  const [primaryErrors, setPrimaryErrors] = useState({});
  const [contactErrors, setContactErrors] = useState({});
  const [qualificationErrors, setQualificationErrors] = useState({});
  const [availabilityErrors, setAvailabilityErrors] = useState({});
  const [countryCode, setCountryCode] = useState('+91');

  useEffect(() => {
    if (id) {
      // dispatch(fetchUserById(id));
    }
  }, [dispatch, id]);

  useEffect(() => {
    if (user) {
      setEditedUser({
        firstname: user.firstname || '',
        middlename: user.middlename || '',
        lastname: user.lastname || '',
        gender: user.gender || '',
        dob: user.date_of_birth || '', // Adjusted to match Django field name
        maritalStatus: user.marital_status || '',
        bloodGroup: user.blood_group || '',
        physicallyHandicapped: user.physically_handicapped || false,
        nationality: user.nationality || ''
      });

      setEditedContact({
        email: user.email || '',
        personalEmail: user.personal_email || '', // Assuming a new field
        mobile: user.mobile || '',
        workNumber: user.work_number || '', // Assuming new fields
        residenceNumber: user.residence_number || ''
      });

      setEditedQualification({
        medicalDegree: user.medical_degree || '', // Assuming new fields
        medicalCollege: user.medical_college || '',
        graduationYear: user.graduation_year || '',
        specialization: user.specialization || '',
        fellowship: user.fellowship || '',
        medicalLicenseNumber: user.medical_license_number || '',
        boardCertifications: user.board_certifications || '',
        yearsOfPractice: user.years_of_practice || '',
        hospitalAffiliations: user.hospital_affiliations || '',
        consultationFee: user.consultation_fee || '',
        professionalBio: user.professional_bio || '',
        experienceDetails: user.experience_details || ''
      });

      setEditedExperience(user.experience || []);

      let startTime = null;
      let endTime = null;
      if (user.preferred_time) { // Adjusted to match Django field name
        const [start, end] = user.preferred_time.split('-');
        startTime = parse(start, 'HH:mm', new Date());
        endTime = parse(end, 'HH:mm', new Date());
      }

      setEditedAvailability({
        preferredLocation: user.preferred_location || '', // Adjusted to match Django field name
        preferredDays: user.preferred_days || [],
        startTime,
        endTime
      });
    }
  }, [user]);

  const handleFieldChange = (field, value) => setEditedUser((prev) => ({ ...prev, [field]: value }));
  const handleContactFieldChange = (field, value) => setEditedContact((prev) => ({ ...prev, [field]: value }));
  const handleQualificationFieldChange = (field, value) => setEditedQualification((prev) => ({ ...prev, [field]: value }));

  const handleDocumentUpload = (documentName, isUploaded, file) => {
    setDocumentUploads(prev => ({
      ...prev,
      [documentName]: { uploaded: isUploaded, file }
    }));
  };

  const handleExperienceFieldChange = (field, value) => {
    setCurrentExperience(prev => ({ ...prev, [field]: value }));
  };

  const handleEditExperience = (index) => {
    setCurrentExperience(editedExperience[index]);
    setEditingIndex(index);
    setOpenExperienceEditModal(true);
  };

  const handleDeleteExperience = (index) => {
    setEditedExperience(prev => prev.filter((_, i) => i !== index));
  };

  const handleExperienceDialogClose = () => {
    setOpenExperienceEditModal(false);
    setCurrentExperience({
      position: '',
      hospital: '',
      startDate: null,
      endDate: null,
      description: ''
    });
    setEditingIndex(null);
    setExperienceErrors({});
  };

  const validateExperienceDetails = () => {
    const errors = {};
    if (!currentExperience.position?.trim()) {
      errors.position = 'Position is required';
    }
    if (!currentExperience.hospital?.trim()) {
      errors.hospital = 'Hospital/Organization is required';
    }
    if (!currentExperience.startDate) {
      errors.startDate = 'Start Date is required';
    }
    if (currentExperience.endDate && currentExperience.startDate && currentExperience.endDate < currentExperience.startDate) {
      errors.endDate = 'End Date must be after Start Date';
    }
    if (currentExperience.description && currentExperience.description.length > 500) {
      errors.description = 'Description must not exceed 500 characters';
    }
    return errors;
  };

  const handleExperienceSubmit1 = () => {
    const errors = validateExperienceDetails();
    setExperienceErrors(errors);

    if (Object.keys(errors).length === 0) {
      const formattedExperience = {
        ...currentExperience,
        startDate: format(currentExperience.startDate, 'yyyy-MM-dd'),
        endDate: currentExperience.endDate ? format(currentExperience.endDate, 'yyyy-MM-dd') : 'Present'
      };

      if (editingIndex !== null) {
        setEditedExperience(prev => {
          const newExperience = [...prev];
          newExperience[editingIndex] = formattedExperience;
          return newExperience;
        });
      } else {
        setEditedExperience(prev => [...prev, formattedExperience]);
      }
      handleExperienceDialogClose();
    }
  };

  const validatePrimaryDetails = () => {
    const errors = {};
    if (!editedUser.firstname?.trim()) errors.firstname = 'First Name is required';
    if (!editedUser.lastname?.trim()) errors.lastname = 'Last Name is required';
    if (editedUser.gender && !['Male', 'Female', 'Other'].includes(editedUser.gender)) {
      errors.gender = 'Gender must be Male, Female, or Other';
    }
    if (editedUser.dob && !/^\d{4}-\d{2}-\d{2}$/.test(editedUser.dob)) {
      errors.dob = 'Date of Birth must be in YYYY-MM-DD format';
    }
    if (editedUser.maritalStatus && !['Single', 'Married', 'Divorced', 'Widowed'].includes(editedUser.maritalStatus)) {
      errors.maritalStatus = 'Invalid marital status';
    }
    if (editedUser.bloodGroup && !['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].includes(editedUser.bloodGroup)) {
      errors.bloodGroup = 'Invalid blood group';
    }
    if (editedUser.nationality && !/^[A-Za-z\s]+$/.test(editedUser.nationality)) {
      errors.nationality = 'Nationality must contain only letters and spaces';
    }
    return errors;
  };

  const validateContactDetails = () => {
    const errors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\d{10}$/;

    if (!editedContact.email?.trim()) {
      errors.email = 'Work Email is required';
    } else if (!emailRegex.test(editedContact.email)) {
      errors.email = 'Invalid email format';
    }

    if (editedContact.personalEmail && !emailRegex.test(editedContact.personalEmail)) {
      errors.personalEmail = 'Invalid personal email format';
    } else if (editedContact.personalEmail && editedContact.email === editedContact.personalEmail) {
      errors.personalEmail = 'Personal Email must be different from Work Email';
    }

    if (editedContact.mobile && !phoneRegex.test(editedContact.mobile)) {
      errors.mobile = 'Mobile Number must be 10 digits';
    }

    if (editedContact.workNumber && !phoneRegex.test(editedContact.workNumber)) {
      errors.workNumber = 'Work Number must be 10 digits';
    }

    if (editedContact.residenceNumber && !phoneRegex.test(editedContact.residenceNumber)) {
      errors.residenceNumber = 'Residence Number must be 10 digits';
    }

    return errors;
  };

  const validateQualificationDetails = () => {
    const errors = {};

    if (editedQualification.graduationYear && !/^\d{4}$/.test(editedQualification.graduationYear)) {
      errors.graduationYear = 'Graduation Year must be a 4-digit year';
    }

    if (editedQualification.medicalLicenseNumber && !/^[A-Z0-9-]+$/i.test(editedQualification.medicalLicenseNumber)) {
      errors.medicalLicenseNumber = 'License Number should contain only letters, numbers, and hyphens';
    }

    if (editedQualification.yearsOfPractice && (isNaN(editedQualification.yearsOfPractice) || editedQualification.yearsOfPractice < 0)) {
      errors.yearsOfPractice = 'Years of Practice must be a positive number';
    }

    if (editedQualification.consultationFee && (isNaN(editedQualification.consultationFee) || editedQualification.consultationFee < 0)) {
      errors.consultationFee = 'Consultation Fee must be a positive number';
    }

    if (editedQualification.professionalBio && editedQualification.professionalBio.length > 500) {
      errors.professionalBio = 'Professional Bio must not exceed 500 characters';
    }

    return errors;
  };

  const validateAvailabilityDetails = () => {
    const errors = {};
    if (!editedAvailability.preferredLocation) {
      errors.preferredLocation = 'Preferred Location is required';
    } else if (!LOCATIONS.includes(editedAvailability.preferredLocation)) {
      errors.preferredLocation = 'Please select a valid location from the list';
    }

    if (!editedAvailability.preferredDays?.length) {
      errors.preferredDays = 'At least one day must be selected';
    }

    if (!editedAvailability.startTime) {
      errors.startTime = 'Start Time is required';
    }

    if (!editedAvailability.endTime) {
      errors.endTime = 'End Time is required';
    } else if (editedAvailability.startTime && editedAvailability.endTime && editedAvailability.startTime >= editedAvailability.endTime) {
      errors.endTime = 'End Time must be after Start Time';
    }

    return errors;
  };

  const calculateProfileCompletion = () => {
    if (!user) return 0;

    const currentUser = openEditModal ? { ...user, ...editedUser } : user;
    const currentContact = openContactEditModal ? { ...user, ...editedContact } : user;
    const currentQualification = openQualificationEditModal ? { ...user, ...editedQualification } : user;
    const currentAvailability = openAvailabilityEditModal
      ? {
          ...user,
          preferredLocation: editedAvailability.preferredLocation,
          preferredDays: editedAvailability.preferredDays,
          preferredTime: editedAvailability.startTime && editedAvailability.endTime
            ? `${format(editedAvailability.startTime, 'HH:mm')}-${format(editedAvailability.endTime, 'HH:mm')}`
            : user.preferred_time
        }
      : user;

    const mergedData = { ...currentUser, ...currentContact, ...currentQualification, ...currentAvailability };

    const basicFields = [
      mergedData.firstname, mergedData.lastname, mergedData.email, mergedData.gender,
      mergedData.dob, mergedData.maritalStatus, mergedData.bloodGroup, mergedData.nationality,
      mergedData.personalEmail, mergedData.mobile, mergedData.workNumber, mergedData.residenceNumber
    ];

    const qualificationFields = [
      mergedData.medicalDegree, mergedData.medicalCollege, mergedData.graduationYear,
      mergedData.specialization, mergedData.medicalLicenseNumber, mergedData.yearsOfPractice,
      mergedData.professionalBio
    ];

    const availabilityFields = [
      mergedData.preferredLocation, mergedData.preferredDays?.length ? 'filled' : '', mergedData.preferredTime
    ];

    const experienceFields = editedExperience.length > 0 ? ['filled'] : [];

    const filledBasicFields = basicFields.filter(field => field && field.toString().trim() !== '').length;
    const filledQualificationFields = qualificationFields.filter(field => field && field.toString().trim() !== '').length;
    const filledAvailabilityFields = availabilityFields.filter(field => field && field.toString().trim() !== '').length;
    const filledExperienceFields = experienceFields.length;
    const uploadedDocuments = Object.values(documentUploads).filter(doc => doc.uploaded).length;

    const basicProgress = (filledBasicFields / basicFields.length) * 35;
    const qualificationProgress = (filledQualificationFields / qualificationFields.length) * 25;
    const availabilityProgress = (filledAvailabilityFields / availabilityFields.length) * 15;
    const experienceProgress = (filledExperienceFields / 1) * 10;
    const documentProgress = (uploadedDocuments / 4) * 15;

    return Math.round(basicProgress + qualificationProgress + availabilityProgress + experienceProgress + documentProgress);
  };

  const profileCompletion = calculateProfileCompletion();

  const status = user?.status ?? 0;
  const statusInfo = STATUS_CHOICES[status] || STATUS_CHOICES[0];
  const initials = `${user?.firstname?.[0] || ''}${user?.lastname?.[0] || ''}`.toUpperCase();
  const isVerified = status === 1;

  const handlePrimarySubmit = async () => {
    const errors = validatePrimaryDetails();
    setPrimaryErrors(errors);

    if (Object.keys(errors).length === 0) {
      const payload = {
        ...editedUser,
        date_of_birth: editedUser.dob, // Match Django field name
        marital_status: editedUser.maritalStatus,
        blood_group: editedUser.bloodGroup,
        physically_handicapped: editedUser.physicallyHandicapped
      };
      await updateUserData(payload);
      setOpenEditModal(false);
      setPrimaryErrors({});
    }
  };

  const handleContactSubmit = async () => {
    const errors = validateContactDetails();
    setContactErrors(errors);

    if (Object.keys(errors).length === 0) {
      const payload = {
        ...editedContact,
        mobile: `${countryCode}${editedContact.mobile}`, // Include country code
        personal_email: editedContact.personalEmail,
        work_number: editedContact.workNumber,
        residence_number: editedContact.residenceNumber
      };
      await updateUserData(payload);
      setOpenContactEditModal(false);
      setContactErrors({});
      setCountryCode('+91');
    }
  };

  const handleQualificationSubmit = async () => {
    const errors = validateQualificationDetails();
    setQualificationErrors(errors);

    if (Object.keys(errors).length === 0) {
      const payload = {
        ...editedQualification,
        medical_degree: editedQualification.medicalDegree,
        medical_college: editedQualification.medicalCollege,
        graduation_year: editedQualification.graduationYear,
        medical_license_number: editedQualification.medicalLicenseNumber,
        years_of_practice: editedQualification.yearsOfPractice,
        consultation_fee: editedQualification.consultationFee,
        board_certifications: editedQualification.boardCertifications,
        hospital_affiliations: editedQualification.hospitalAffiliations,
        professional_bio: editedQualification.professionalBio
      };
      await updateUserData(payload);
      setOpenQualificationEditModal(false);
      setQualificationErrors({});
    }
  };

  const handleAvailabilitySubmit = async () => {
    const errors = validateAvailabilityDetails();
    setAvailabilityErrors(errors);

    if (Object.keys(errors).length === 0) {
      const payload = {
        preferred_location: editedAvailability.preferredLocation,
        preferred_days: editedAvailability.preferredDays,
        preferred_time: editedAvailability.startTime && editedAvailability.endTime
          ? `${format(editedAvailability.startTime, 'HH:mm')}-${format(editedAvailability.endTime, 'HH:mm')}`
          : ''
      };
      await updateUserData(payload);
      setOpenAvailabilityEditModal(false);
      setAvailabilityErrors({});
    }
  };

  const handleExperienceSubmit = async () => {
    const errors = validateExperienceDetails();
    setExperienceErrors(errors);

    if (Object.keys(errors).length === 0) {
      const formattedExperience = {
        ...currentExperience,
        startDate: format(currentExperience.startDate, 'yyyy-MM-dd'),
        endDate: currentExperience.endDate ? format(currentExperience.endDate, 'yyyy-MM-dd') : 'Present'
      };

      if (editingIndex !== null) {
        setEditedExperience(prev => {
          const newExperience = [...prev];
          newExperience[editingIndex] = formattedExperience;
          return newExperience;
        });
      } else {
        setEditedExperience(prev => [...prev, formattedExperience]);
      }

      const payload = { experience: editedExperience };
      await updateUserData(payload);
      handleExperienceDialogClose();
    }
  };

  const updateUserData = async (payload) => {
    try {
      const response = await axios.put(`http://localhost:8000/api/users/user/create_user/${id}/`, {
        ...user, // Include existing data
        ...payload,
        experience: editedExperience // Ensure experience is included
      }, {
        headers: {
          'Content-Type': 'application/json',
          // Add authentication headers if required (e.g., Authorization)
        }
      });
      // dispatch(updateUser(response.data)); // Update Redux store if needed
      console.log('User updated:', response.data);
    } catch (error) {
      console.error('Error updating user:', error);
      // Handle error (e.g., show alert or update error state)
    }
  };

  if (loading) return <Box textAlign="center" mt={15}><CircularProgress size={60} thickness={5} /></Box>;
  if (error) return <Typography color="error" textAlign="center" mt={15} variant="h6">{error}</Typography>;
  if (!user) return <Typography textAlign="center" mt={15} variant="h6" color="text.secondary">User not found.</Typography>;

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Box px={isMobile ? 1 : 2} pb={2}>
        <Paper elevation={isMobile ? 3 : 10} sx={{ borderRadius: isMobile ? 3 : 5, p: isMobile ? 2 : 5, mb: 3 }}>
          <Stack direction={isMobile ? 'column' : 'row'} spacing={isMobile ? 2 : 4} alignItems={isMobile ? 'flex-start' : 'center'} mb={isMobile ? 2 : 4} sx={{ borderBottom: '2px solid #eee', pb: isMobile ? 2 : 3 }}>
            <Avatar sx={{ bgcolor: '#1565c0', width: isMobile ? 60 : 100, height: isMobile ? 60 : 100, fontSize: isMobile ? 24 : 40, fontWeight: 700 }}>{initials || '?'}</Avatar>
            <Box flexGrow={1}>
              <Typography variant={isMobile ? 'h5' : 'h3'} fontWeight={900}>{user.firstname} {user.lastname}</Typography>
              <Typography variant="body1" color="text.secondary">Username: {user.username}</Typography>
              <Typography variant="body1" color="text.secondary">Email: {user.email}</Typography>
              <Typography variant="body1" color="text.secondary">Gender: {user.gender}</Typography>
            </Box>
            {!isMobile && <Chip label={`${statusInfo.icon} ${statusInfo.text}`} color={statusInfo.color} variant="outlined" sx={{ fontWeight: 700, fontSize: '1.1rem', borderWidth: 2, borderRadius: 2, px: 2, py: 0.5 }} />}
          </Stack>
          <Box p={isMobile ? 2 : 4} sx={{ bgcolor: '#dcedc8', borderRadius: 3, textAlign: 'center' }}>
            <Typography variant="body1" sx={{ fontWeight: 700, color: '#2e7d32', fontSize: isMobile ? '0.9rem' : '1.15rem' }}>{statusInfo.message}</Typography>
          </Box>
        </Paper>

        <Paper elevation={2} sx={{ borderRadius: 2 }}>
          <Box display="flex" alignItems="center" justifyContent="space-between" p={2}>
            <Tabs value={tabValue} onChange={(_, val) => setTabValue(val)} variant="scrollable" scrollButtons="auto" allowScrollButtonsMobile>
              <Tab label="Basic Details" />
              <Tab label="Qualifications" />
              <Tab label="Availability" />
              <Tab label="Document" />
            </Tabs>

            <Box display="flex" alignItems="center" gap={2} minWidth={isMobile ? 200 : 300}>
              <Typography variant="body2" color="text.secondary" fontWeight={600}>
                Profile Completion
              </Typography>
              <Box display="flex" alignItems="center" gap={1} flex={1}>
                <LinearProgress
                  variant="determinate"
                  value={profileCompletion}
                  sx={{
                    flex: 1,
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: '#e0e0e0',
                    '& .MuiLinearProgress-bar': {
                      borderRadius: 4,
                      backgroundColor: profileCompletion >= 80 ? '#4caf50' : profileCompletion >= 50 ? '#ff9800' : '#f44336'
                    }
                  }}
                />
                <Typography variant="body2" fontWeight={700} color={profileCompletion >= 80 ? 'success.main' : profileCompletion >= 50 ? 'warning.main' : 'error.main'}>
                  {profileCompletion}%
                </Typography>
              </Box>
            </Box>
          </Box>
        </Paper>

        <Box display="flex" flexDirection="column" gap={4}>
          <TabPanel value={tabValue} index={0}>
            <Box display="flex" flexDirection={isMobile ? 'column' : 'row'} gap={4}>
              <Paper elevation={3} sx={{ flex: 1, p: 3, borderRadius: 3 }}>
                <Box display="flex" justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" fontWeight={700}>Primary Details</Typography>
                  {!isVerified && (
                    <IconButton size="small" onClick={() => setOpenEditModal(true)}>
                      <EditIcon fontSize="small" />
                    </IconButton>
                  )}
                </Box>
                <Divider sx={{ mb: 2 }} />
                <Box display="flex" flexWrap="wrap">
                  <Box width="50%"><ProfileField label="First Name" value={user.firstname} /></Box>
                  <Box width="50%"><ProfileField label="Middle Name" value={user.middlename || '-Not Set-'} /></Box>
                  <Box width="50%"><ProfileField label="Last Name" value={user.lastname} /></Box>
                  <Box width="50%"><ProfileField label="Display Name" value={`${user.firstname} ${user.lastname}`} /></Box>
                  <Box width="50%"><ProfileField label="Gender" value={user.gender} /></Box>
                  <Box width="50%"><ProfileField label="Date of Birth" value={user.date_of_birth ? format(new Date(user.date_of_birth), 'yyyy-MM-dd') : '-Not Set-'} /></Box>
                  <Box width="50%"><ProfileField label="Marital Status" value={user.marital_status || '-Not Set-'} /></Box>
                  <Box width="50%"><ProfileField label="Blood Group" value={user.blood_group || '-Not Set-'} /></Box>
                  <Box width="50%"><ProfileField label="Physically Handicapped" value={user.physically_handicapped ? 'Yes' : 'No'} /></Box>
                  <Box width="50%"><ProfileField label="Nationality" value={user.nationality || '-Not Set-'} /></Box>
                </Box>
              </Paper>

              <Paper elevation={3} sx={{ flex: 1, p: 3, borderRadius: 3 }}>
                <Box display="flex" justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" fontWeight={700}>Contact Details</Typography>
                  {!isVerified && (
                    <IconButton size="small" onClick={() => setOpenContactEditModal(true)}>
                      <EditIcon fontSize="small" />
                    </IconButton>
                  )}
                </Box>
                <Divider sx={{ mb: 2 }} />
                <Box display="flex" flexWrap="wrap">
                  <Box width="50%"><ProfileField label="Work Email" value={user.email} /></Box>
                  <Box width="50%"><ProfileField label="Personal Email" value={user.personal_email || '-Not Set-'} /></Box>
                  <Box width="50%"><ProfileField label="Mobile Number" value={user.mobile || '-Not Set-'} /></Box>
                  <Box width="50%"><ProfileField label="Work Number" value={user.work_number || '-Not Set-'} /></Box>
                  <Box width="50%"><ProfileField label="Residence Number" value={user.residence_number || '-Not Set-'} /></Box>
                </Box>
              </Paper>
            </Box>
          </TabPanel>

          <TabPanel value={tabValue} index={1}>
            <Box display="flex" flexDirection={isMobile ? 'column' : 'row'} gap={4}>
              <Paper elevation={3} sx={{ p: 3, borderRadius: 3, width: '100%' }}>
                <Box display="flex" justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" fontWeight={700}>Qualification Details</Typography>
                  {!isVerified && (
                    <IconButton size="small" onClick={() => setOpenQualificationEditModal(true)}>
                      <EditIcon fontSize="small" />
                    </IconButton>
                  )}
                </Box>
                <Divider sx={{ mb: 2 }} />
                <Box display="flex" flexWrap="wrap">
                  <Box width={isMobile ? "100%" : "33.33%"}><ProfileField label="Degree" value={user.medical_degree || '-Not Set-'} /></Box>
                  <Box width={isMobile ? "100%" : "33.33%"}><ProfileField label="College" value={user.medical_college || '-Not Set-'} /></Box>
                  <Box width={isMobile ? "100%" : "33.33%"}><ProfileField label="Graduation Year" value={user.graduation_year || '-Not Set-'} /></Box>
                  <Box width={isMobile ? "100%" : "33.33%"}><ProfileField label="Specialization" value={user.specialization || '-Not Set-'} /></Box>
                  <Box width={isMobile ? "100%" : "33.33%"}><ProfileField label="Fellowship" value={user.fellowship || '-Not Set-'} /></Box>
                  <Box width={isMobile ? "100%" : "33.33%"}><ProfileField label="License No." value={user.medical_license_number || '-Not Set-'} /></Box>
                  <Box width={isMobile ? "100%" : "33.33%"}><ProfileField label="Years of Practice" value={user.years_of_practice ? `${user.years_of_practice} years` : '-Not Set-'} /></Box>
                  <Box width={isMobile ? "100%" : "33.33%"}><ProfileField label="Consultation Fee (per day)" value={user.consultation_fee ? `₹${user.consultation_fee}` : '-Not Set-'} /></Box>
                  <Box width={isMobile ? "100%" : "33.33%"}><ProfileField label="Board Certifications" value={user.board_certifications || '-Not Set-'} /></Box>
                  <Box width="100%"><ProfileField label="Hospital Affiliations" value={user.hospital_affiliations || '-Not Set-'} /></Box>
                  <Box width="100%"><ProfileField label="Professional Bio" value={user.professional_bio || '-Not Set-'} /></Box>
                </Box>
              </Paper>

              <Paper elevation={3} sx={{ p: 3, borderRadius: 3, width: '100%' }}>
                <Box display="flex" justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" fontWeight={700}>Experience Details</Typography>
                  {!isVerified && (
                    <Button variant="contained" size="small" onClick={() => setOpenExperienceEditModal(true)}>
                      Add Experience
                    </Button>
                  )}
                </Box>
                <Divider sx={{ mb: 2 }} />
                {editedExperience.length > 0 ? (
                  <List>
                    {editedExperience.map((exp, index) => (
                      <ListItem key={index} divider>
                        <ListItemText
                          primary={`${exp.position} at ${exp.hospital}`}
                          secondary={
                            <>
                              <Typography variant="body2" color="text.secondary">
                                {`${exp.startDate} - ${exp.endDate}`}
                              </Typography>
                              <Typography variant="body2" color="text.secondary">
                                {exp.description || 'No description provided'}
                              </Typography>
                            </>
                          }
                        />
                        {!isVerified && (
                          <ListItemSecondaryAction>
                            <IconButton edge="end" onClick={() => handleEditExperience(index)}>
                              <EditIcon />
                            </IconButton>
                            <IconButton edge="end" onClick={() => handleDeleteExperience(index)}>
                              <DeleteIcon />
                            </IconButton>
                          </ListItemSecondaryAction>
                        )}
                      </ListItem>
                    ))}
                  </List>
                ) : (
                  <Typography variant="body1" color="text.secondary">No experience details added yet.</Typography>
                )}
              </Paper>
            </Box>
          </TabPanel>

          <TabPanel value={tabValue} index={2}>
            <Box display="flex" flexDirection={isMobile ? 'column' : 'row'} gap={4}>
              <Paper elevation={3} sx={{ flex: 1, p: 3, borderRadius: 3 }}>
                <Box display="flex" justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" fontWeight={700}>Availability Details</Typography>
                  {!isVerified && (
                    <IconButton size="small" onClick={() => setOpenAvailabilityEditModal(true)}>
                      <EditIcon fontSize="small" />
                    </IconButton>
                  )}
                </Box>
                <Divider sx={{ mb: 2 }} />
                <Box display="flex" flexWrap="wrap">
                  <Box width={isMobile ? "100%" : "33.33%"}>
                    <ProfileField label="Preferred Location" value={user.preferred_location || '-Not Set-'} />
                  </Box>
                  <Box width={isMobile ? "100%" : "33.33%"}>
                    <ProfileField
                      label="Preferred Days"
                      value={user.preferred_days?.length ? user.preferred_days.join(', ') : '-Not Set-'}
                    />
                  </Box>
                  <Box width={isMobile ? "100%" : "33.33%"}>
                    <ProfileField label="Preferred Time" value={user.preferred_time || '-Not Set-'} />
                  </Box>
                </Box>
              </Paper>
            </Box>
          </TabPanel>

          <TabPanel value={tabValue} index={3}>
            <Typography variant="h6" fontWeight={700} gutterBottom>Upload Required Documents</Typography>
            <Divider sx={{ mb: 2 }} />
            <Box display="grid" gridTemplateColumns={isMobile ? '1fr' : 'repeat(2, 1fr)'} gap={2}>
              <DocumentUpload label="Aadhar Card" onUploadChange={handleDocumentUpload} />
              <DocumentUpload label="PAN Card" onUploadChange={handleDocumentUpload} />
              <DocumentUpload label="Passport Photo" onUploadChange={handleDocumentUpload} />
              <DocumentUpload label="Signature" onUploadChange={handleDocumentUpload} />
            </Box>
          </TabPanel>
        </Box>

        <Dialog open={openEditModal} onClose={() => {
          setOpenEditModal(false);
          setPrimaryErrors({});
        }} maxWidth="sm" fullWidth>
          <DialogTitle>Edit Primary Details</DialogTitle>
          <DialogContent dividers>
            <Box display="flex" flexWrap="wrap" gap={2}>
              <TextField
                fullWidth
                label="First Name"
                value={editedUser.firstname}
                onChange={(e) => handleFieldChange('firstname', e.target.value)}
                error={!!primaryErrors.firstname}
                helperText={primaryErrors.firstname}
                required
              />
              <TextField
                fullWidth
                label="Middle Name"
                value={editedUser.middlename}
                onChange={(e) => handleFieldChange('middlename', e.target.value)}
              />
              <TextField
                fullWidth
                label="Last Name"
                value={editedUser.lastname}
                onChange={(e) => handleFieldChange('lastname', e.target.value)}
                error={!!primaryErrors.lastname}
                helperText={primaryErrors.lastname}
                required
              />
              <FormControl fullWidth error={!!primaryErrors.gender}>
                <InputLabel>Gender</InputLabel>
                <Select
                  value={editedUser.gender}
                  label="Gender"
                  onChange={(e) => handleFieldChange('gender', e.target.value)}
                >
                  <MenuItem value="">None</MenuItem>
                  <MenuItem value="Male">Male</MenuItem>
                  <MenuItem value="Female">Female</MenuItem>
                  <MenuItem value="Other">Other</MenuItem>
                </Select>
                {primaryErrors.gender && <Typography variant="caption" color="error">{primaryErrors.gender}</Typography>}
              </FormControl>
              <DatePicker
                label="Date of Birth"
                value={editedUser.dob ? new Date(editedUser.dob) : null}
                onChange={(newValue) => {
                  handleFieldChange('dob', newValue ? format(newValue, 'yyyy-MM-dd') : '');
                }}
                slotProps={{
                  textField: {
                    fullWidth: true,
                    error: !!primaryErrors.dob,
                    helperText: primaryErrors.dob || "Select date (YYYY-MM-DD)"
                  }
                }}
              />
              <FormControl fullWidth error={!!primaryErrors.maritalStatus}>
                <InputLabel>Marital Status</InputLabel>
                <Select
                  value={editedUser.maritalStatus}
                  label="Marital Status"
                  onChange={(e) => handleFieldChange('maritalStatus', e.target.value)}
                >
                  <MenuItem value="">None</MenuItem>
                  <MenuItem value="Single">Single</MenuItem>
                  <MenuItem value="Married">Married</MenuItem>
                  <MenuItem value="Divorced">Divorced</MenuItem>
                  <MenuItem value="Widowed">Widowed</MenuItem>
                </Select>
                {primaryErrors.maritalStatus && <Typography variant="caption" color="error">{primaryErrors.maritalStatus}</Typography>}
              </FormControl>
              <FormControl fullWidth error={!!primaryErrors.bloodGroup}>
                <InputLabel>Blood Group</InputLabel>
                <Select
                  value={editedUser.bloodGroup}
                  label="Blood Group"
                  onChange={(e) => handleFieldChange('bloodGroup', e.target.value)}
                >
                  <MenuItem value="">None</MenuItem>
                  <MenuItem value="A+">A+</MenuItem>
                  <MenuItem value="A-">A-</MenuItem>
                  <MenuItem value="B+">B+</MenuItem>
                  <MenuItem value="B-">B-</MenuItem>
                  <MenuItem value="AB+">AB+</MenuItem>
                  <MenuItem value="AB-">AB-</MenuItem>
                  <MenuItem value="O+">O+</MenuItem>
                  <MenuItem value="O-">O-</MenuItem>
                </Select>
                {primaryErrors.bloodGroup && <Typography variant="caption" color="error">{primaryErrors.bloodGroup}</Typography>}
              </FormControl>
              <TextField
                fullWidth
                label="Nationality"
                value={editedUser.nationality}
                onChange={(e) => handleFieldChange('nationality', e.target.value)}
                error={!!primaryErrors.nationality}
                helperText={primaryErrors.nationality}
              />
            </Box>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => {
              setOpenEditModal(false);
              setPrimaryErrors({});
            }} color="secondary">Cancel</Button>
            <Button variant="contained" onClick={handlePrimarySubmit}>Save</Button>
          </DialogActions>
        </Dialog>

        <Dialog open={openContactEditModal} onClose={() => {
          setOpenContactEditModal(false);
          setContactErrors({});
          setCountryCode('+91');
        }} maxWidth="sm" fullWidth>
          <DialogTitle>Edit Contact Details</DialogTitle>
          <DialogContent dividers>
            <Box display="flex" flexWrap="wrap" gap={2}>
              <TextField
                fullWidth
                label="Work Email"
                type="email"
                value={editedContact.email}
                onChange={(e) => handleContactFieldChange('email', e.target.value)}
                error={!!contactErrors.email}
                helperText={contactErrors.email}
                required
              />
              <TextField
                fullWidth
                label="Personal Email"
                type="email"
                value={editedContact.personalEmail}
                onChange={(e) => handleContactFieldChange('personalEmail', e.target.value)}
                error={!!contactErrors.personalEmail}
                helperText={contactErrors.personalEmail || "Must be different from Work Email"}
              />
              <Box display="flex" gap={2} width="100%">
                <FormControl sx={{ minWidth: 120 }} error={!!contactErrors.mobile}>
                  <InputLabel>Country Code</InputLabel>
                  <Select
                    value={countryCode}
                    label="Country Code"
                    onChange={(e) => setCountryCode(e.target.value)}
                  >
                    <MenuItem value="+91">+91 (India)</MenuItem>
                    <MenuItem value="+1">+1 (US)</MenuItem>
                    <MenuItem value="+44">+44 (UK)</MenuItem>
                    <MenuItem value="+61">+61 (Australia)</MenuItem>
                  </Select>
                </FormControl>
                <TextField
                  fullWidth
                  label="Mobile Number"
                  type="tel"
                  value={editedContact.mobile}
                  onChange={(e) => handleContactFieldChange('mobile', e.target.value)}
                  error={!!contactErrors.mobile}
                  helperText={contactErrors.mobile || "Enter 10 digits"}
                />
              </Box>
              <TextField
                fullWidth
                label="Work Number"
                type="tel"
                value={editedContact.workNumber}
                onChange={(e) => handleContactFieldChange('workNumber', e.target.value)}
                error={!!contactErrors.workNumber}
                helperText={contactErrors.workNumber || "Enter 10 digits"}
              />
              <TextField
                fullWidth
                label="Residence Number"
                type="tel"
                value={editedContact.residenceNumber}
                onChange={(e) => handleContactFieldChange('residenceNumber', e.target.value)}
                error={!!contactErrors.residenceNumber}
                helperText={contactErrors.residenceNumber || "Enter 10 digits"}
              />
            </Box>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => {
              setOpenContactEditModal(false);
              setContactErrors({});
              setCountryCode('+91');
            }} color="secondary">Cancel</Button>
            <Button
              variant="contained"
              onClick={handleContactSubmit}
              disabled={Object.keys(validateContactDetails()).length > 0}
            >
              Save
            </Button>
          </DialogActions>
        </Dialog>

        <Dialog open={openQualificationEditModal} onClose={() => {
          setOpenQualificationEditModal(false);
          setQualificationErrors({});
        }} maxWidth="md" fullWidth>
          <DialogTitle>Edit Qualification Details</DialogTitle>
          <DialogContent dividers>
            <Box display="flex" flexWrap="wrap" gap={2}>
              <FormControl fullWidth>
                <InputLabel>Degree</InputLabel>
                <Select
                  value={editedQualification.medicalDegree}
                  label="Degree"
                  onChange={(e) => handleQualificationFieldChange('medicalDegree', e.target.value)}
                >
                  <MenuItem value="">None</MenuItem>
                  <MenuItem value="MBBS">MBBS</MenuItem>
                  <MenuItem value="BDS">BDS</MenuItem>
                  <MenuItem value="BAMS">BAMS</MenuItem>
                  <MenuItem value="BHMS">BHMS</MenuItem>
                  <MenuItem value="BUMS">BUMS</MenuItem>
                  <MenuItem value="MD">MD</MenuItem>
                  <MenuItem value="MS">MS</MenuItem>
                  <MenuItem value="MDS">MDS</MenuItem>
                  <MenuItem value="DNB">DNB</MenuItem>
                  <MenuItem value="DM">DM</MenuItem>
                  <MenuItem value="MCh">MCh</MenuItem>
                  <MenuItem value="Other">Other</MenuItem>
                </Select>
              </FormControl>

              <TextField
                fullWidth
                label="College"
                value={editedQualification.medicalCollege}
                onChange={(e) => handleQualificationFieldChange('medicalCollege', e.target.value)}
                placeholder="Enter college name"
              />

              <TextField
                fullWidth
                label="Graduation Year"
                type="number"
                value={editedQualification.graduationYear}
                onChange={(e) => handleQualificationFieldChange('graduationYear', e.target.value)}
                error={!!qualificationErrors.graduationYear}
                helperText={qualificationErrors.graduationYear || "Enter 4-digit year (e.g., 2020)"}
                placeholder="2020"
              />

              <FormControl fullWidth>
                <InputLabel>Specialization</InputLabel>
                <Select
                  value={editedQualification.specialization}
                  label="Specialization"
                  onChange={(e) => handleQualificationFieldChange('specialization', e.target.value)}
                >
                  <MenuItem value="">None</MenuItem>
                  <MenuItem value="General Medicine">General Medicine</MenuItem>
                  <MenuItem value="Cardiology">Cardiology</MenuItem>
                  <MenuItem value="Dermatology">Dermatology</MenuItem>
                  <MenuItem value="Endocrinology">Endocrinology</MenuItem>
                  <MenuItem value="Gastroenterology">Gastroenterology</MenuItem>
                  <MenuItem value="General Surgery">General Surgery</MenuItem>
                  <MenuItem value="Gynecology">Gynecology</MenuItem>
                  <MenuItem value="Neurology">Neurology</MenuItem>
                  <MenuItem value="Oncology">Oncology</MenuItem>
                  <MenuItem value="Ophthalmology">Ophthalmology</MenuItem>
                  <MenuItem value="Orthopedics">Orthopedics</MenuItem>
                  <MenuItem value="Pediatrics">Pediatrics</MenuItem>
                  <MenuItem value="Psychiatry">Psychiatry</MenuItem>
                  <MenuItem value="Radiology">Radiology</MenuItem>
                  <MenuItem value="Urology">Urology</MenuItem>
                  <MenuItem value="ENT">ENT (Ear, Nose, Throat)</MenuItem>
                  <MenuItem value="Anesthesiology">Anesthesiology</MenuItem>
                  <MenuItem value="Pathology">Pathology</MenuItem>
                  <MenuItem value="Emergency Medicine">Emergency Medicine</MenuItem>
                  <MenuItem value="Family Medicine">Family Medicine</MenuItem>
                  <MenuItem value="Other">Other</MenuItem>
                </Select>
              </FormControl>

              <TextField
                fullWidth
                label="Fellowship"
                value={editedQualification.fellowship}
                onChange={(e) => handleQualificationFieldChange('fellowship', e.target.value)}
                placeholder="e.g., Fellowship in Interventional Cardiology"
                helperText="Any post-graduation fellowship or super-specialty training"
              />

              <TextField
                fullWidth
                label="License Number"
                value={editedQualification.medicalLicenseNumber}
                onChange={(e) => handleQualificationFieldChange('medicalLicenseNumber', e.target.value)}
                error={!!qualificationErrors.medicalLicenseNumber}
                helperText={qualificationErrors.medicalLicenseNumber || "Enter your registration number"}
                placeholder="e.g., MCI-12345 or State-67890"
              />

              <TextField
                fullWidth
                label="Years of Practice"
                type="number"
                value={editedQualification.yearsOfPractice}
                onChange={(e) => handleQualificationFieldChange('yearsOfPractice', e.target.value)}
                error={!!qualificationErrors.yearsOfPractice}
                helperText={qualificationErrors.yearsOfPractice || "Total years of practice"}
                placeholder="5"
              />

              <TextField
                fullWidth
                label="Consultation Fee (₹) per day"
                type="number"
                value={editedQualification.consultationFee}
                onChange={(e) => handleQualificationFieldChange('consultationFee', e.target.value)}
                error={!!qualificationErrors.consultationFee}
                helperText={qualificationErrors.consultationFee || "Consultation fee in Indian Rupees"}
                placeholder="500"
              />

              <TextField
                fullWidth
                label="Board Certifications"
                multiline
                rows={2}
                value={editedQualification.boardCertifications}
                onChange={(e) => handleQualificationFieldChange('boardCertifications', e.target.value)}
                placeholder="e.g., American Board of Internal Medicine, Royal College of Physicians"
                helperText="List any board certifications or professional memberships"
              />

              <TextField
                fullWidth
                label="Hospital Affiliations"
                multiline
                rows={2}
                value={editedQualification.hospitalAffiliations}
                onChange={(e) => handleQualificationFieldChange('hospitalAffiliations', e.target.value)}
                placeholder="e.g., Apollo Hospital - Senior Consultant, Max Healthcare - Visiting Consultant"
                helperText="List current hospital affiliations and positions"
              />

              <TextField
                fullWidth
                label="Professional Bio"
                multiline
                rows={4}
                value={editedQualification.professionalBio}
                onChange={(e) => handleQualificationFieldChange('professionalBio', e.target.value)}
                error={!!qualificationErrors.professionalBio}
                helperText={qualificationErrors.professionalBio || "Describe yourself and your experience (max 500 chars)"}
                placeholder="e.g., Experienced cardiologist with over 15 years in interventional cardiology..."
                inputProps={{ maxLength: 500 }}
              />
            </Box>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => {
              setOpenQualificationEditModal(false);
              setQualificationErrors({});
            }} color="secondary">Cancel</Button>
            <Button
              variant="contained"
              onClick={handleQualificationSubmit}
              disabled={Object.keys(validateQualificationDetails()).length > 0}
            >
              Save
            </Button>
          </DialogActions>
        </Dialog>

        <Dialog
          open={openAvailabilityEditModal}
          onClose={() => {
            setOpenAvailabilityEditModal(false);
            setAvailabilityErrors({});
          }}
          maxWidth="sm"
          fullWidth
        >
          <DialogTitle>Edit Availability Details</DialogTitle>
          <DialogContent dividers>
            <Box display="flex" flexWrap="wrap" gap={2}>
              <FormControl fullWidth error={!!availabilityErrors.preferredLocation}>
                <InputLabel>Preferred Location</InputLabel>
                <Select
                  value={editedAvailability.preferredLocation}
                  label="Preferred Location"
                  onChange={(e) => setEditedAvailability((prev) => ({ ...prev, preferredLocation: e.target.value }))}
                >
                  <MenuItem value="">None</MenuItem>
                  {LOCATIONS.map((location) => (
                    <MenuItem key={location} value={location}>{location}</MenuItem>
                  ))}
                </Select>
                {availabilityErrors.preferredLocation && (
                  <Typography variant="caption" color="error">{availabilityErrors.preferredLocation}</Typography>
                )}
              </FormControl>
              <FormControl fullWidth error={!!availabilityErrors.preferredDays}>
                <InputLabel>Preferred Days</InputLabel>
                <Select
                  multiple
                  value={editedAvailability.preferredDays}
                  label="Preferred Days"
                  onChange={(e) => setEditedAvailability((prev) => ({ ...prev, preferredDays: e.target.value }))}
                  renderValue={(selected) => selected.join(', ')}
                >
                  {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day) => (
                    <MenuItem key={day} value={day}>
                      {day}
                    </MenuItem>
                  ))}
                </Select>
                {availabilityErrors.preferredDays && (
                  <Typography variant="caption" color="error">{availabilityErrors.preferredDays}</Typography>
                )}
              </FormControl>
              <TimePicker
                label="Start Time (IST)"
                value={editedAvailability.startTime}
                onChange={(newValue) => setEditedAvailability((prev) => ({ ...prev, startTime: newValue }))}
                slotProps={{
                  textField: {
                    fullWidth: true,
                    error: !!availabilityErrors.startTime,
                    helperText: availabilityErrors.startTime
                  }
                }}
                ampm={true}
                timeZone="Asia/Kolkata"
              />
              <TimePicker
                label="End Time (IST)"
                value={editedAvailability.endTime}
                onChange={(newValue) => setEditedAvailability((prev) => ({ ...prev, endTime: newValue }))}
                slotProps={{
                  textField: {
                    fullWidth: true,
                    error: !!availabilityErrors.endTime,
                    helperText: availabilityErrors.endTime
                  }
                }}
                ampm={true}
                timeZone="Asia/Kolkata"
              />
            </Box>
          </DialogContent>
          <DialogActions>
            <Button
              onClick={() => {
                setOpenAvailabilityEditModal(false);
                setAvailabilityErrors({});
              }}
              color="secondary"
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              onClick={handleAvailabilitySubmit}
              disabled={Object.keys(validateAvailabilityDetails()).length > 0}
            >
              Save
            </Button>
          </DialogActions>
        </Dialog>

        <Dialog
          open={openExperienceEditModal}
          onClose={handleExperienceDialogClose}
          maxWidth="md"
          fullWidth
        >
          <DialogTitle>{editingIndex !== null ? 'Edit Experience' : 'Add Experience'}</DialogTitle>
          <DialogContent dividers>
            <Box display="flex" flexWrap="wrap" gap={2}>
              <TextField
                fullWidth
                label="Position"
                value={currentExperience.position}
                onChange={(e) => handleExperienceFieldChange('position', e.target.value)}
                error={!!experienceErrors.position}
                helperText={experienceErrors.position || 'e.g., Senior Cardiologist'}
                required
              />
              <TextField
                fullWidth
                label="Hospital/Organization"
                value={currentExperience.hospital}
                onChange={(e) => handleExperienceFieldChange('hospital', e.target.value)}
                error={!!experienceErrors.hospital}
                helperText={experienceErrors.hospital || 'e.g., Apollo Hospital'}
                required
              />
              <DatePicker
                label="Start Date"
                value={currentExperience.startDate ? new Date(currentExperience.startDate) : null}
                onChange={(newValue) => handleExperienceFieldChange('startDate', newValue)}
                slotProps={{
                  textField: {
                    fullWidth: true,
                    error: !!experienceErrors.startDate,
                    helperText: experienceErrors.startDate || 'Select start date'
                  }
                }}
              />
              <DatePicker
                label="End Date"
                value={currentExperience.endDate && currentExperience.endDate !== 'Present' ? new Date(currentExperience.endDate) : null}
                onChange={(newValue) => handleExperienceFieldChange('endDate', newValue)}
                slotProps={{
                  textField: {
                    fullWidth: true,
                    error: !!experienceErrors.endDate,
                    helperText: experienceErrors.endDate || 'Leave blank if current position'
                  }
                }}
              />
              <TextField
                fullWidth
                label="Description"
                multiline
                rows={4}
                value={currentExperience.description}
                onChange={(e) => handleExperienceFieldChange('description', e.target.value)}
                error={!!experienceErrors.description}
                helperText={experienceErrors.description || 'Describe your role and responsibilities (max 500 chars)'}
                inputProps={{ maxLength: 500 }}
              />
            </Box>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleExperienceDialogClose} color="secondary">
              Cancel
            </Button>
            <Button
              variant="contained"
              onClick={handleExperienceSubmit}
              disabled={Object.keys(validateExperienceDetails()).length > 0}
            >
              {editingIndex !== null ? 'Update' : 'Add'}
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </LocalizationProvider>
  );
};

export default UserProfile;