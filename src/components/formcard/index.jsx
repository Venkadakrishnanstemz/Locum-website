// import { useEffect, useState } from "react";
// import {
//   TextField,
//   Typography,
//   Box,
//   Select,
//   MenuItem,
//   FormControl,
//   FormHelperText,
//   Avatar,
// } from "@mui/material";
// import { toast } from "react-toastify";
// import { login } from "../../redux/authSlices";
// import FileUpload from "../fileUpload";
// import "./style.css";
// import apiClient from "../../api/apiClient";
// import { useDispatch, useSelector } from "react-redux";
// import CustomButton from "../atoms/customButton";

// const getUserRole = (userType) => {
//   switch (userType) {
//     case 1:
//       return "Admin";
//     case 2:
//       return "User";
//     default:
//       return "Guest";
//   }
// };

// const CustomToast = ({ userData }) => (
//   <Box
//     sx={{
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "space-between",
//     }}
//   >
//     <Box sx={{ display: "flex", alignItems: "center" }}>
//       <Avatar alt={userData?.username} sx={{ fontSize: "40px", mr: 1 }} />
//       <Box sx={{ ml: 1 }}>
//         <Typography variant="subtitle1" fontWeight="bold">
//           {userData?.username}
//         </Typography>
//         <Typography variant="body2" sx={{ color: "gray", fontSize: "small" }}>
//           {getUserRole(Number(userData?.usertype))}
//         </Typography>
//       </Box>
//     </Box>
//   </Box>
// );

// export default function FormCard(props) {
//   const { tab, setTab } = props;

//   const dispatch = useDispatch();
//   const { error } = useSelector((state) => state.auth);
//   const [role, setRole] = useState("");
//   const [userName, setUserName] = useState("");
//   const [password, setPassword] = useState("");
//   const [fullName, setFullName] = useState("");
//   const [email, setEmail] = useState("");
//   const [gender, setGender] = useState("");
//   const [location, setLocation] = useState("");
//   const [profileFile, setProfileFile] = useState("");
//   const [certificateFile, setCertificateFile] = useState("");
//   const [registerFile, setRegisterFile] = useState("");
//   const [documentFile, setDocumentFile] = useState("");
//   const [errorProfileFile, setErrorProfileFile] = useState("");
//   const [errorRegisterFile, setErrorRegisterFile] = useState("");
//   const [errorDocumentFile, setErrorDocumentFile] = useState("");
//   const [errorCertificateFile, setErrorCertificateFile] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [errorUserName, setErrorUserName] = useState("");
//   const [errorFullName, setErrorFullName] = useState("");
//   const [errorPassword, setErrorPassword] = useState("");
//   const [errorEmail, setErrorEmail] = useState("");
//   const [errorRole, setErrorRole] = useState("");
//   const [errorGender, setErrorGender] = useState("");
//   const [errorLocation, setErrorLocation] = useState("");
//   const [errorConfirmPassword, setErrorConfirmPassword] = useState("");

//   const selectedRole = (e) => {
//     setRole(e.target.value);
//     setErrorRole("");
//   };

//   const selectedLocation = (e) => {
//     setLocation(e.target.value);
//     setErrorLocation("");
//   };

//   const selectedGender = (e) => {
//     setGender(e.target.value);
//     setErrorGender("");
//   };

//   const onChangeEmail = (e) => {
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     setEmail(e.target.value);

//     if (!emailRegex.test(email)) {
//       setErrorEmail("Please enter a valid email address.");
//     } else {
//       setErrorEmail("");
//     }
//   };

//   const selectedProfileFile = (e) => {
//     setProfileFile(e.target.files[0]);
//     setErrorProfileFile("");
//   };

//   const selectedCertificateFile = (e) => {
//     setCertificateFile(e.target.files[0]);
//     setErrorCertificateFile("");
//   };

//   const selectedRegisterFile = (e) => {
//     setRegisterFile(e.target.files[0]);
//     setErrorRegisterFile("");
//   };

//   const selectedDocumentFile = (e) => {
//     setDocumentFile(e.target.files[0]);
//     setErrorDocumentFile("");
//   };

//   const onChangeUserName = (e) => {
//     setUserName(e.target.value);
//     setErrorUserName("");
//   };

//   const onChangeFullName = (e) => {
//     setFullName(e.target.value);
//     setErrorFullName("");
//   };

//   const onChangePassword = (e) => {
//     setPassword(e.target.value);
//     setErrorPassword("");
//   };

//   const onChangeConfirmPassword = (e) => {
//     setConfirmPassword(e.target.value);
//     setErrorConfirmPassword("");
//   };

//   const submit = async () => {
//     if (tab === "login") {
//       let valid = true;
//       if (userName === "") {
//         valid = false;
//         setErrorUserName("please enter the User Name");
//       }
//       if (password === "") {
//         valid = false;
//         setErrorPassword("please enter the Password");
//       }
//       if (valid) {
//         const payload = {
//           username: userName,
//           password: password,
//           id_varcher: null
//         };
//         const response = await dispatch(login(payload));
//         if (response?.meta?.requestStatus === "fulfilled") {
//           const userData = response.payload.userData;
//           toast(<CustomToast userData={userData} />);
//         }
//       }
//     } else {
//       let valid = true;
//       if (email === "" || errorEmail !== "") {
//         valid = false;
//         setErrorEmail("Please enter a valid email address.");
//       }
//       if (role === "") {
//         valid = false;
//         setErrorRole("please select Your Role");
//       }
//       if (gender === "") {
//         valid = false;
//         setErrorGender("please select Your Gender");
//       }
//       if (location === "") {
//         valid = false;
//         setErrorLocation("please select Your Location");
//       }
//       if (fullName === "") {
//         valid = false;
//         setErrorFullName("please enter the Full Name");
//       }
//       if (confirmPassword === "") {
//         valid = false;
//         setErrorConfirmPassword("please enter the confirm password");
//       }
//       if (confirmPassword !== "" && confirmPassword !== password) {
//         valid = false;
//         setErrorConfirmPassword("Confirm Password Not Match");
//       }
//       if (certificateFile === "") {
//         valid = false;
//         setErrorCertificateFile("Please upload your certificate");
//       }
//       if (profileFile === "") {
//         valid = false;
//         setErrorProfileFile("Please upload your certificate");
//       }
//       if (registerFile === "") {
//         valid = false;
//         setErrorRegisterFile("Please upload your certificate");
//       }
//       if (documentFile === "") {
//         valid = false;
//         setErrorDocumentFile("Please upload your certificate");
//       }
//       if (valid) {
//         const formData = new FormData();
//         formData.append("fullname", fullName);
//         formData.append("username", userName);
//         formData.append("email", email);
//         formData.append("password", password);
//         formData.append("gender", gender);
//         formData.append("location", location);
//         formData.append("role", role);
//         formData.append("profile", profileFile);
//         formData.append("certificate", certificateFile);
//         formData.append("register", registerFile);
//         formData.append("document", documentFile);
//         const response = await apiClient.post(
//           "users/auth/create_user",
//           formData
//         );
//         if (response?.data?.status) {
//           // setTab("login");
//           toast.success("User created successfully!");
//         }
//       }
//     }
//   };

//   const reset = () => {
//     setRole("");
//     setUserName("");
//     setPassword("");
//     setFullName("");
//     setEmail("");
//     setConfirmPassword("");
//     setConfirmPassword("");
//     setErrorFullName("");
//     setErrorUserName("");
//     setErrorPassword("");
//     setErrorEmail("");
//     setErrorConfirmPassword("");
//     setErrorRole("");
//     setErrorGender("");
//     setErrorLocation("");
//     setErrorProfileFile("");
//     setErrorCertificateFile("");
//     setErrorRegisterFile("");
//     setErrorDocumentFile("");
//   };

//   useEffect(() => {
//     reset();
//   }, [tab]);

//   return (
//     <>

//       {tab === "login" ? (
//         <>

//           <Typography
//             variant="h5"
//             fontWeight={700}
//             sx={{ textAlign: "center" }}
//           >
//             Welcome back
//           </Typography>
//           <Typography
//             variant="body2"
//             color="text.secondary"
//             sx={{ textAlign: "center" }}
//           >
//             Sign in to access your account
//           </Typography>

//           <Box
//             component="form"
//             noValidate
//             autoComplete="off"
//             className="formField"
//           >
//             <Box mb={2}>
//               <label className="fw-semibold d-block text-start mb-1">
//                 Username
//               </label>
//               <TextField
//                 fullWidth
//                 variant="outlined"
//                 value={userName}
//                 onChange={onChangeUserName}
//                 placeholder="Enter your username"
//                 InputLabelProps={{ shrink: false }}
//                 error={!!errorUserName}
//                 helperText={errorUserName}
//                 sx={{
//                   "& .MuiInputBase-input": {
//                     padding: "10px",
//                   },
//                 }}
//               />
//             </Box>
//             <Box mb={2}>
//               <label className="fw-semibold d-block text-start mb-1">
//                 Password
//               </label>
//               <TextField
//                 fullWidth
//                 value={password}
//                 variant="outlined"
//                 type="password"
//                 onChange={onChangePassword}
//                 placeholder="Enter your password"
//                 InputLabelProps={{ shrink: false }}
//                 error={!!errorPassword}
//                 helperText={errorPassword}
//                 sx={{
//                   "& .MuiInputBase-input": {
//                     padding: "10px",
//                   },
//                 }}
//               />
//             </Box>

//             {error && (
//               <Typography
//                 fontSize="12px"
//                 color="error"
//                 textAlign="center"
//                 mt={2}
//               >
//                 {error}
//               </Typography>
//             )}

//             <CustomButton fullWidth onClick={submit}>
//               Sign In
//             </CustomButton>

//             <Box className="text-center m-3">
//               <a href="#" className="fw-bold text-decoration-none text-primary">
//                 Forget password?
//               </a>
//             </Box>
//           </Box>
//         </>
//       ) : (
//         <>
//           <Typography
//             variant="h5"
//             fontWeight={700}
//             sx={{ textAlign: "center" }}
//           >
//             Create an account
//           </Typography>

//           <Box
//             component="form"
//             noValidate
//             autoComplete="off"
//             className="formField"
//           >
//             <Box className="fieldWidth">
//               <label className="fw-semibold d-block text-start mb-1">
//                 Full Name
//               </label>
//               <TextField
//                 fullWidth
//                 placeholder="Enter your full name"
//                 variant="outlined"
//                 value={fullName}
//                 onChange={onChangeFullName}
//                 error={!!errorFullName}
//                 helperText={errorFullName}
//                 InputLabelProps={{ shrink: false }}
//                 sx={{
//                   "& .MuiInputBase-input": {
//                     padding: "10px",
//                   },
//                 }}
//               />
//             </Box>
//             <div className="row">
//               <div className="col-md-6">
//                 <Box className="fieldWidth">
//                   <label className="fw-semibold d-block text-start mb-1">
//                     User Name
//                   </label>
//                   <TextField
//                     fullWidth
//                     placeholder="Enter your user name"
//                     value={userName}
//                     onChange={onChangeUserName}
//                     variant="outlined"
//                     InputLabelProps={{ shrink: false }}
//                     error={!!errorUserName}
//                     helperText={errorUserName}
//                     sx={{
//                       "& .MuiInputBase-input": {
//                         padding: "10px",
//                       },
//                     }}
//                   />
//                 </Box>
//               </div>
//               <div className="col-md-6 fieldWidth">
//                 <FormControl fullWidth error={!!errorGender}>
//                   <label className="fw-semibold d-block text-start mb-1">
//                     Select Gender
//                   </label>
//                   <Select
//                     labelId="gender-label"
//                     value={gender}
//                     onChange={selectedGender}
//                     variant="outlined"
//                     displayEmpty
//                     sx={{
//                       "& .MuiSelect-select": {
//                         padding: "10px",
//                       },
//                     }}
//                   >
//                     <MenuItem value="" disabled>
//                       Choose your Gender
//                     </MenuItem>
//                     <MenuItem value="male">Male</MenuItem>
//                     <MenuItem value="female">Female</MenuItem>
//                     <MenuItem value="others">Others</MenuItem>
//                   </Select>
//                   {errorGender && (
//                     <FormHelperText>{errorGender}</FormHelperText>
//                   )}
//                 </FormControl>
//               </div>
//             </div>

//             <Box className="fieldWidth">
//               <label className="fw-semibold d-block text-start mb-1">
//                 Email
//               </label>
//               <TextField
//                 fullWidth
//                 type="email"
//                 onChange={onChangeEmail}
//                 placeholder="Enter your email"
//                 variant="outlined"
//                 value={email}
//                 InputLabelProps={{ shrink: false }}
//                 error={!!errorEmail}
//                 helperText={errorEmail}
//                 sx={{
//                   "& .MuiInputBase-input": {
//                     padding: "10px",
//                   },
//                 }}
//               />
//             </Box>
//             <div className="row">
//               <div className="col-md-6">
//                 <Box className="fieldWidth">
//                   <label className="fw-semibold d-block text-start mb-1">
//                     Password
//                   </label>
//                   <TextField
//                     fullWidth
//                     type="password"
//                     placeholder="Enter your password"
//                     variant="outlined"
//                     onChange={onChangePassword}
//                     InputLabelProps={{ shrink: false }}
//                     value={password}
//                     error={!!errorPassword}
//                     helperText={errorPassword}
//                     sx={{
//                       "& .MuiInputBase-input": {
//                         padding: "10px",
//                       },
//                     }}
//                   />
//                 </Box>
//               </div>
//               <div className="col-md-6">
//                 <Box className="fieldWidth">
//                   <label className="fw-semibold d-block text-start mb-1">
//                     Confirm Password
//                   </label>
//                   <TextField
//                     fullWidth
//                     type="password"
//                     placeholder="Confirm your password"
//                     variant="outlined"
//                     value={confirmPassword}
//                     onChange={onChangeConfirmPassword}
//                     InputLabelProps={{ shrink: false }}
//                     error={!!errorConfirmPassword}
//                     helperText={errorConfirmPassword}
//                     sx={{
//                       "& .MuiInputBase-input": {
//                         padding: "10px",
//                       },
//                     }}
//                   />
//                 </Box>
//               </div>
//             </div>

//             <div className="row">
//               <div className="col-md-6 fieldWidth">
//                 <FormControl fullWidth error={!!errorRole}>
//                   <label className="fw-semibold d-block text-start mb-1">
//                     Select Role
//                   </label>
//                   <Select
//                     labelId="role-label"
//                     value={role}
//                     onChange={selectedRole}
//                     variant="outlined"
//                     displayEmpty
//                     sx={{
//                       "& .MuiSelect-select": {
//                         padding: "10px",
//                       },
//                     }}
//                   >
//                     <MenuItem value="" disabled>
//                       Choose your role
//                     </MenuItem>
//                     <MenuItem value="1">Admin</MenuItem>
//                     <MenuItem value="2">Technician</MenuItem>
//                     <MenuItem value="3">Nurse</MenuItem>
//                     <MenuItem value="4">Doctor</MenuItem>
//                   </Select>
//                   {errorRole && <FormHelperText>{errorRole}</FormHelperText>}
//                 </FormControl>
//               </div>
//               <div className="col-md-6 fieldWidth">
//                 <FormControl fullWidth error={!!errorLocation}>
//                   <label className="fw-semibold d-block text-start mb-1">
//                     Preferred Location
//                   </label>
//                   <Select
//                     labelId="role-label"
//                     value={location}
//                     onChange={selectedLocation}
//                     variant="outlined"
//                     displayEmpty
//                     sx={{
//                       "& .MuiSelect-select": {
//                         padding: "10px",
//                       },
//                     }}
//                   >
//                     <MenuItem value="" disabled>
//                       Choose your location
//                     </MenuItem>
//                     <MenuItem value="1">Chennai</MenuItem>
//                     <MenuItem value="2">Delhi</MenuItem>
//                     <MenuItem value="3">Mumbai</MenuItem>
//                   </Select>
//                   {errorLocation && (
//                     <FormHelperText>{errorLocation}</FormHelperText>
//                   )}
//                 </FormControl>
//               </div>
//             </div>

//             <div className="row">
//               <div className="col-md-6">
//                 <Box className="fieldWidth">
//                   <FileUpload
//                     title="Upload Profile"
//                     error={errorProfileFile}
//                     onChange={selectedProfileFile}
//                     helperText="This field is required."
//                   />
//                 </Box>
//               </div>
//               <div className="col-md-6">
//                 <Box className="fieldWidth">
//                   <FileUpload
//                     title="Certificates"
//                     onChange={selectedCertificateFile}
//                     error={errorCertificateFile}
//                     helperText="This field is required."
//                   />
//                 </Box>
//               </div>
//             </div>

//             <div className="row mb-2">
//               <div className="col-md-6">
//                 <Box className="fieldWidth">
//                   <FileUpload
//                     title="Registration Number"
//                     error={errorRegisterFile}
//                     onChange={selectedRegisterFile}
//                     helperText="This field is required."
//                   />
//                 </Box>
//               </div>
//               <div className="col-md-6">
//                 <Box className="fieldWidth">
//                   <FileUpload
//                     title="Other Documents"
//                     onChange={selectedDocumentFile}
//                     error={errorDocumentFile}
//                     helperText="This field is required."
//                   />
//                 </Box>
//               </div>
//             </div>

//             <CustomButton onClick={submit} fullWidth>
//               Register
//             </CustomButton>
//           </Box>
//         </>
//       )}
//     </>
//   );
// }

// import { useEffect, useState } from "react";
// import {
//   TextField,
//   Typography,
//   Box,
//   Select,
//   MenuItem,
//   FormControl,
//   FormHelperText,
//   Avatar,
//   Modal,
//   CircularProgress,
// } from "@mui/material";
// import { toast } from "react-toastify";
// import { login } from "../../redux/authSlices";
// import FileUpload from "../fileUpload";
// import "./style.css";
// import apiClient from "../../api/apiClient";
// import { useDispatch, useSelector } from "react-redux";
// import CustomButton from "../atoms/customButton";
// import HourglassEmptyIcon from "@mui/icons-material/HourglassEmpty";
// import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
// import AssignmentIndIcon from '@mui/icons-material/AssignmentInd';
// import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
// import HourglassBottomIcon from '@mui/icons-material/HourglassBottom';
// // Modal style
// const modalStyle = {
//   position: 'absolute',
//   top: '50%',
//   left: '50%',
//   transform: 'translate(-50%, -50%)',
//   width: 400,
//   bgcolor: 'background.paper',
//   boxShadow: 24,
//   p: 4,
//   borderRadius: 2,
//   textAlign: 'center'
// };

// const getUserRole = (userType) => {
//   switch (userType) {
//     case 1:
//       return "Admin";
//     case 2:
//       return "User";
//     default:
//       return "Guest";
//   }
// };

// const CustomToast = ({ userData }) => (
//   <Box
//     sx={{
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "space-between",
//     }}
//   >
//     <Box sx={{ display: "flex", alignItems: "center" }}>
//       <Avatar alt={userData?.username} sx={{ fontSize: "40px", mr: 1 }} />
//       <Box sx={{ ml: 1 }}>
//         <Typography variant="subtitle1" fontWeight="bold">
//           {userData?.username}
//         </Typography>
//         <Typography variant="body2" sx={{ color: "gray", fontSize: "small" }}>
//           {getUserRole(Number(userData?.usertype))}
//         </Typography>

//       </Box>
//     </Box>
//   </Box>
// );

// export default function FormCard(props) {
//   const { tab, setTab } = props;

//   const dispatch = useDispatch();
//   const { error } = useSelector((state) => state.auth);
//   const [role, setRole] = useState("");
//   const [userName, setUserName] = useState("");
//   const [password, setPassword] = useState("");
//   const [fullName, setFullName] = useState("");
//   const [email, setEmail] = useState("");
//   const [gender, setGender] = useState("");
//   const [location, setLocation] = useState("");
//   const [profileFile, setProfileFile] = useState("");
//   const [certificateFile, setCertificateFile] = useState("");
//   const [registerFile, setRegisterFile] = useState("");
//   const [documentFile, setDocumentFile] = useState("");
//   const [errorProfileFile, setErrorProfileFile] = useState("");
//   const [errorRegisterFile, setErrorRegisterFile] = useState("");
//   const [errorDocumentFile, setErrorDocumentFile] = useState("");
//   const [errorCertificateFile, setErrorCertificateFile] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [errorUserName, setErrorUserName] = useState("");
//   const [errorFullName, setErrorFullName] = useState("");
//   const [errorPassword, setErrorPassword] = useState("");
//   const [errorEmail, setErrorEmail] = useState("");
//   const [errorRole, setErrorRole] = useState("");
//   const [errorGender, setErrorGender] = useState("");
//   const [errorLocation, setErrorLocation] = useState("");
//   const [errorConfirmPassword, setErrorConfirmPassword] = useState("");
//   const [verificationModalOpen, setVerificationModalOpen,userData] = useState(false);
//   const [verificationStatus, setVerificationStatus] = useState("pending");
//   const [verificationTimer, setVerificationTimer] = useState(null);
// const [usertemp, setusertemp] = useState({});
//   const selectedRole = (e) => {
//     setRole(e.target.value);
//     setErrorRole("");
//   };

//   const selectedLocation = (e) => {
//     setLocation(e.target.value);
//     setErrorLocation("");
//   };

//   const selectedGender = (e) => {
//     setGender(e.target.value);
//     setErrorGender("");
//   };

//   const onChangeEmail = (e) => {
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     setEmail(e.target.value);

//     if (!emailRegex.test(e.target.value)) {
//       setErrorEmail("Please enter a valid email address.");
//     } else {
//       setErrorEmail("");
//     }
//   };

//   const selectedProfileFile = (e) => {
//     setProfileFile(e.target.files[0]);
//     setErrorProfileFile("");
//   };

//   const selectedCertificateFile = (e) => {
//     setCertificateFile(e.target.files[0]);
//     setErrorCertificateFile("");
//   };

//   const selectedRegisterFile = (e) => {
//     setRegisterFile(e.target.files[0]);
//     setErrorRegisterFile("");
//   };

//   const selectedDocumentFile = (e) => {
//     setDocumentFile(e.target.files[0]);
//     setErrorDocumentFile("");
//   };

//   const onChangeUserName = (e) => {
//     setUserName(e.target.value);
//     setErrorUserName("");
//   };

//   const onChangeFullName = (e) => {
//     setFullName(e.target.value);
//     setErrorFullName("");
//   };

//   const onChangePassword = (e) => {
//     setPassword(e.target.value);
//     setErrorPassword("");
//   };

//   const onChangeConfirmPassword = (e) => {
//     setConfirmPassword(e.target.value);
//     setErrorConfirmPassword("");
//   };

//   const submit = async () => {
//     if (tab === "login") {
//       let valid = true;
//       if (userName === "") {
//         valid = false;
//         setErrorUserName("please enter the User Name");
//       }
//       // if (password === "") {
//       //   valid = false;
//       //   setErrorPassword("please enter the Password");
//       // }
//       if (valid) {
//         const payload = {
//           username: userName,
//           // password: password,
//           id_varcher: null
//         };
//         const response = await dispatch(login(payload));
//         if (response?.meta?.requestStatus === "fulfilled") {
//           const userData = response.payload.userData;
//           toast(<CustomToast userData={userData} />);
//         }
//       }
//     } else {
//       let valid = true;
//       if (email === "" || errorEmail !== "") {
//         valid = false;
//         setErrorEmail("Please enter a valid email address.");
//       }
//       if (role === "") {
//         valid = false;
//         setErrorRole("please select Your Role");
//       }
//       if (gender === "") {
//         valid = false;
//         setErrorGender("please select Your Gender");
//       }
//       if (location === "") {
//         valid = false;
//         setErrorLocation("please select Your Location");
//       }
//       if (fullName === "") {
//         valid = false;
//         setErrorFullName("please enter the Full Name");
//       }
//       // if (confirmPassword === "") {
//       //   valid = false;
//       //   setErrorConfirmPassword("please enter the confirm password");
//       // }
//       // if (confirmPassword !== "" && confirmPassword !== password) {
//       //   valid = false;
//       //   setErrorConfirmPassword("Confirm Password Not Match");
//       // }
//       if (!certificateFile) {
//         valid = false;
//         setErrorCertificateFile("Please upload your certificate");
//       }
//       if (!profileFile) {
//         valid = false;
//         setErrorProfileFile("Please upload your profile picture");
//       }
//       if (!registerFile) {
//         valid = false;
//         setErrorRegisterFile("Please upload your registration document");
//       }
//       if (!documentFile) {
//         valid = false;
//         setErrorDocumentFile("Please upload your other documents");
//       }
//       if (valid) {
//         const formData = new FormData();
//         formData.append("fullname", fullName);
//         formData.append("username", userName);
//         formData.append("email", email);
//         // formData.append("password", password);
//         formData.append("gender", gender);
//         formData.append("location", location);
//         formData.append("role", role);
//         formData.append("profile", profileFile);
//         formData.append("certificate", certificateFile);
//         formData.append("register", registerFile);
//         formData.append("document", documentFile);

//         try {
//           const response = await apiClient.post(
//             "users/auth/create_user",
//             formData
//           );

//           if (response?.data?.status) {
//             toast.success("Registration submitted for verification!");
//             setVerificationModalOpen(true);
//             setusertemp(response.data.user);
//           localStorage.setItem("registrationTime", new Date().toISOString());  
//             // Simulate 24-hour verification process (5 seconds for demo)
// //          useEffect(() => {
// //   const registrationTime = localStorage.getItem("registrationTime");

// //   if (registrationTime) {
// //     const now = new Date();
// //     const registeredDate = new Date(registrationTime);
// //     const diffInHours = (now - registeredDate) / (1000 * 60 * 60); // ms to hours

// //     if (diffInHours >= 24) {
// //       setVerificationStatus("verified");
// //     } else {
// //       setVerificationStatus("pending");
// //     }
// //   }
// // }, []);
//   useEffect(() => {
//     const registrationTime = localStorage.getItem("registrationTime");

//     if (userData?.status === 1) {
//       // Already verified
//       if (registrationTime) {
//         const now = new Date();
//         const registeredDate = new Date(registrationTime);
//         const diffInHours = (now - registeredDate) / (1000 * 60 * 60);

//         if (diffInHours >= 24) {
//           setVerificationStatus("verified");
//         } else {
//           setVerificationStatus("pending");
//         }
//       } else {
//         setVerificationStatus("verified"); // No wait required
//       }
//     } else {
//       setVerificationStatus("pending");
//     }
//   }, [userData]);
//  // Change to 24*60*60*1000 for actual 24 hours

//             setVerificationTimer(timer);
//           }
//         } catch (error) {
//           toast.error("Registration failed. Please try again.");
//         }
//       }
//     }
//   };

//   const reset = () => {
//     setRole("");
//     setUserName("");
//     setPassword("");
//     setFullName("");
//     setEmail("");
//     setConfirmPassword("");
//     setErrorFullName("");
//     setErrorUserName("");
//     setErrorPassword("");
//     setErrorEmail("");
//     setErrorConfirmPassword("");
//     setErrorRole("");
//     setErrorGender("");
//     setErrorLocation("");
//     setErrorProfileFile("");
//     setErrorCertificateFile("");
//     setErrorRegisterFile("");
//     setErrorDocumentFile("");
//     setVerificationStatus("pending");
//   };

//   useEffect(() => {
//     return () => {
//       if (verificationTimer) {
//         clearTimeout(verificationTimer);
//       }
//     };
//   }, [verificationTimer]);

//   useEffect(() => {
//     reset();
//   }, [tab]);

//   return (
//     <>
//       {/* Verification Status Modal */}
//       <Modal
//         open={verificationModalOpen}
//         onClose={() => {
//           if (verificationStatus === "verified") {
//             setVerificationModalOpen(false);
//           }
//         }}
//         aria-labelledby="verification-modal-title"
//         aria-describedby="verification-modal-description"
//       >
//  <Modal open={verificationModalOpen} onClose={() => setVerificationModalOpen(false)}>
//   <Box
//     sx={{
//       ...modalStyle,
//       width: 400,
//       height: 280,
//       p: 4,
//       bgcolor: "background.paper",
//       borderRadius: 10,
//       boxShadow: 24,
//       textAlign: "center",
//       display: "flex",
//       flexDirection: "column",
//       justifyContent: "center",
//       alignItems: "center",
//       transition: "all 0.6s ease",
//       "&:hover": {
//         transform: "scale(1.01)",
//         boxShadow: 10,
//         cursor: "default",
//       },
//     }}
//   >
//     {verificationStatus === "pending" ? (
//       <>
//         {/* <CircularProgress color="warning" sx={{ mb: 2 }} /> */}
//  <div
//   style={{
//     position: "relative",
//     top: "0px",
//     left: "0%",
//     maxWidth: "200px",
//     width: "100%",
//     height: "30px",
//     background: "linear-gradient(to right, white, black)",
//     backgroundSize: "200% 100%",
//     animation: "gradientAnimation 10s linear infinite reverse",
//     animationDelay: "2s",
//     borderRadius: "10px",
//     boxShadow: "0 0 3px",
//     // WebkitBoxReflect:
//     //   "below 1px linear-gradient(to bottom, rgba(0,0,0,0), rgba(0,0,0,0.4))",
//   }}
// >
//   <p
//     style={{
//       color: "white",
//       mixBlendMode: "difference",
//       textAlign: "center",
//       margin: "0",
//       fontSize: "12px",
//       lineHeight: "30px",
//       fontFamily: "Arial, Helvetica, sans-serif",
//       textShadow: "0 0 3px",
//       padding: "0",
//       letterSpacing: "5px",
//     }}
//   >
//     In Progress<span></span>
//   </p>
//   <style>
//     {`
//       @keyframes gradientAnimation {
//         0% { background-position: 0; }
//         100% { background-position: 200% 0; }
//       }
//     `}
//   </style>
// </div>


// <style>
//   {`
//     @keyframes rotate {
//       0% { transform: rotate(0deg); }
//       100% { transform: rotate(360deg); }
//     }
//   `}
// </style><br></br>

//         <Typography
//           variant="h6"
//           gutterBottom
//           sx={{ display: "flex", alignItems: "center", gap: 1 }}
//         >
//           <HourglassBottomIcon color="warning" />
//           Account Verification in Progress
//         </Typography>

//         <Typography
//           sx={{ mb: 1, display: "flex", alignItems: "center", gap: 1 }}
//         >
//           <InfoOutlinedIcon color="info" />
//           Your registration is under review by our team.
//         </Typography>

//         <Typography
//           variant="body2"
//           color="text.secondary"
//           sx={{
//             mt: 1,
//             display: "flex",
//             alignItems: "center",
//             gap: 1,
//             justifyContent: "center",
//           }}
//         >
//           <HourglassEmptyIcon color="warning" />
//           Please come back after{" "}
//           <Box
//             component="span"
//             sx={{ fontWeight: "bold", color: "red", mx: 0.5 }}
//           >
//             24 hours
//           </Box>{" "}
//           to check your account status.
//         </Typography>

//         <Typography
//           sx={{
//             mt: 2,
//             display: "flex",
//             alignItems: "center",
//             gap: 1,
//             justifyContent: "center",
//           }}
//         >
//           <AssignmentIndIcon color="primary" />
//           <strong>Registration ID:</strong>{" "}
//           <Box component="span" sx={{ ml: 0.5 }}>
//             {usertemp?.id_varcher}
//           </Box>
//         </Typography>
//       </>
//     ) : (
//       <>
//         <CheckCircleOutlineIcon color="success" sx={{ fontSize: 60, mb: 2 }} />
//         <Typography variant="h6" color="success.main" gutterBottom>
//           Account Verified!
//         </Typography>
//         <Typography sx={{ mb: 2 }}>
//           Your account has been verified successfully.
//         </Typography>
//         <CustomButton
//           fullWidth
//           onClick={() => {
//             setVerificationModalOpen(false);
//             setTab("login");
//             localStorage.removeItem("registrationTime");
//           }}
//         >
//           Go to Login
//         </CustomButton>
//       </>
//     )}
//   </Box>
// </Modal>


//       </Modal>

//       {tab === "login" ? (
//         <>
//           <Typography
//             variant="h5"
//             fontWeight={700}
//             sx={{ textAlign: "center" }}
//           >
//             Welcome back
//           </Typography>
//           <Typography
//             variant="body2"
//             color="text.secondary"
//             sx={{ textAlign: "center" }}
//           >
//             Sign in to access your account
//           </Typography>

//           <Box
//             component="form"
//             noValidate
//             autoComplete="off"
//             className="formField"
//           >
//             <Box mb={2}>
//               <label className="fw-semibold d-block text-start mb-1">
//                 Username
//               </label>
//               <TextField
//                 fullWidth
//                 variant="outlined"
//                 value={userName}
//                 onChange={onChangeUserName}
//                 placeholder="Enter your username"
//                 InputLabelProps={{ shrink: false }}
//                 error={!!errorUserName}
//                 helperText={errorUserName}
//                 sx={{
//                   "& .MuiInputBase-input": {
//                     padding: "10px",
//                   },
//                 }}
//               />
//             </Box>
//             {/* <Box mb={2}>
//               <label className="fw-semibold d-block text-start mb-1">
//                 Password
//               </label>
//               <TextField
//                 fullWidth
//                 value={password}
//                 variant="outlined"
//                 type="password"
//                 onChange={onChangePassword}
//                 placeholder="Enter your password"
//                 InputLabelProps={{ shrink: false }}
//                 error={!!errorPassword}
//                 helperText={errorPassword}
//                 sx={{
//                   "& .MuiInputBase-input": {
//                     padding: "10px",
//                   },
//                 }}
//               />
//             </Box> */}

//             {error && (
//               <Typography
//                 fontSize="12px"
//                 color="error"
//                 textAlign="center"
//                 mt={2}
//               >
//                 {error}
//               </Typography>
//             )}

//             <CustomButton fullWidth onClick={submit}>
//               Sign In
//             </CustomButton>

//             <Box className="text-center m-3">
//               <a href="#" className="fw-bold text-decoration-none text-primary">
//                 Forget password?
//               </a>
//             </Box>
//           </Box>
//         </>
//       ) : (
//         <>
//           <Typography
//             variant="h5"
//             fontWeight={700}
//             sx={{ textAlign: "center" }}
//           >
//             Create an account
//           </Typography>

//           <Box
//             component="form"
//             noValidate
//             autoComplete="off"
//             className="formField"
//           >
//             <Box className="fieldWidth">
//               <label className="fw-semibold d-block text-start mb-1">
//                 Full Name
//               </label>
//               <TextField
//                 fullWidth
//                 placeholder="Enter your full name"
//                 variant="outlined"
//                 value={fullName}
//                 onChange={onChangeFullName}
//                 error={!!errorFullName}
//                 helperText={errorFullName}
//                 InputLabelProps={{ shrink: false }}
//                 sx={{
//                   "& .MuiInputBase-input": {
//                     padding: "10px",
//                   },
//                 }}
//               />
//             </Box>
//             <div className="row">
//               <div className="col-md-6">
//                 <Box className="fieldWidth">
//                   <label className="fw-semibold d-block text-start mb-1">
//                     User Name
//                   </label>
//                   <TextField
//                     fullWidth
//                     placeholder="Enter your user name"
//                     value={userName}
//                     onChange={onChangeUserName}
//                     variant="outlined"
//                     InputLabelProps={{ shrink: false }}
//                     error={!!errorUserName}
//                     helperText={errorUserName}
//                     sx={{
//                       "& .MuiInputBase-input": {
//                         padding: "10px",
//                       },
//                     }}
//                   />
//                 </Box>
//               </div>
//               <div className="col-md-6 fieldWidth">
//                 <FormControl fullWidth error={!!errorGender}>
//                   <label className="fw-semibold d-block text-start mb-1">
//                     Select Gender
//                   </label>
//                   <Select
//                     labelId="gender-label"
//                     value={gender}
//                     onChange={selectedGender}
//                     variant="outlined"
//                     displayEmpty
//                     sx={{
//                       "& .MuiSelect-select": {
//                         padding: "10px",
//                       },
//                     }}
//                   >
//                     <MenuItem value="" disabled>
//                       Choose your Gender
//                     </MenuItem>
//                     <MenuItem value="male">Male</MenuItem>
//                     <MenuItem value="female">Female</MenuItem>
//                     <MenuItem value="others">Others</MenuItem>
//                   </Select>
//                   {errorGender && (
//                     <FormHelperText>{errorGender}</FormHelperText>
//                   )}
//                 </FormControl>
//               </div>
//             </div>

//             <Box className="fieldWidth">
//               <label className="fw-semibold d-block text-start mb-1">
//                 Email
//               </label>
//               <TextField
//                 fullWidth
//                 type="email"
//                 onChange={onChangeEmail}
//                 placeholder="Enter your email"
//                 variant="outlined"
//                 value={email}
//                 InputLabelProps={{ shrink: false }}
//                 error={!!errorEmail}
//                 helperText={errorEmail}
//                 sx={{
//                   "& .MuiInputBase-input": {
//                     padding: "10px",
//                   },
//                 }}
//               />
//             </Box>
//             {/* <div className="row">
//               <div className="col-md-6">
//                 <Box className="fieldWidth">
//                   <label className="fw-semibold d-block text-start mb-1">
//                     Password
//                   </label>
//                   <TextField
//                     fullWidth
//                     type="password"
//                     placeholder="Enter your password"
//                     variant="outlined"
//                     onChange={onChangePassword}
//                     InputLabelProps={{ shrink: false }}
//                     value={password}
//                     error={!!errorPassword}
//                     helperText={errorPassword}
//                     sx={{
//                       "& .MuiInputBase-input": {
//                         padding: "10px",
//                       },
//                     }}
//                   />
//                 </Box>
//               </div>
//               <div className="col-md-6">
//                 <Box className="fieldWidth">
//                   <label className="fw-semibold d-block text-start mb-1">
//                     Confirm Password
//                   </label>
//                   <TextField
//                     fullWidth
//                     type="password"
//                     placeholder="Confirm your password"
//                     variant="outlined"
//                     value={confirmPassword}
//                     onChange={onChangeConfirmPassword}
//                     InputLabelProps={{ shrink: false }}
//                     error={!!errorConfirmPassword}
//                     helperText={errorConfirmPassword}
//                     sx={{
//                       "& .MuiInputBase-input": {
//                         padding: "10px",
//                       },
//                     }}
//                   />
//                 </Box>
//               </div>
//             </div> */}

//             <div className="row">
//               <div className="col-md-6 fieldWidth">
//                 <FormControl fullWidth error={!!errorRole}>
//                   <label className="fw-semibold d-block text-start mb-1">
//                     Select Role
//                   </label>
//                   <Select
//                     labelId="role-label"
//                     value={role}
//                     onChange={selectedRole}
//                     variant="outlined"
//                     displayEmpty
//                     sx={{
//                       "& .MuiSelect-select": {
//                         padding: "10px",
//                       },
//                     }}
//                   >
//                     <MenuItem value="" disabled>
//                       Choose your role
//                     </MenuItem>
//                     <MenuItem value="1">Admin</MenuItem>
//                     <MenuItem value="2">Technician</MenuItem>
//                     <MenuItem value="3">Nurse</MenuItem>
//                     <MenuItem value="4">Doctor</MenuItem>
//                   </Select>
//                   {errorRole && <FormHelperText>{errorRole}</FormHelperText>}
//                 </FormControl>
//               </div>
//               <div className="col-md-6 fieldWidth">
//                 <FormControl fullWidth error={!!errorLocation}>
//                   <label className="fw-semibold d-block text-start mb-1">
//                     Preferred Location
//                   </label>
//                   <Select
//                     labelId="role-label"
//                     value={location}
//                     onChange={selectedLocation}
//                     variant="outlined"
//                     displayEmpty
//                     sx={{
//                       "& .MuiSelect-select": {
//                         padding: "10px",
//                       },
//                     }}
//                   >
//                     <MenuItem value="" disabled>
//                       Choose your location
//                     </MenuItem>
//                     <MenuItem value="1">Chennai</MenuItem>
//                     <MenuItem value="2">Delhi</MenuItem>
//                     <MenuItem value="3">Mumbai</MenuItem>
//                   </Select>
//                   {errorLocation && (
//                     <FormHelperText>{errorLocation}</FormHelperText>
//                   )}
//                 </FormControl>
//               </div>
//             </div>

//             <div className="row">
//               <div className="col-md-6">
//                 <Box className="fieldWidth">
//                   <FileUpload
//                     title="Upload Profile"
//                     error={errorProfileFile}
//                     onChange={selectedProfileFile}
//                     helperText="This field is required."
//                   />
//                 </Box>
//               </div>
//               <div className="col-md-6">
//                 <Box className="fieldWidth">
//                   <FileUpload
//                     title="Certificates"
//                     onChange={selectedCertificateFile}
//                     error={errorCertificateFile}
//                     helperText="This field is required."
//                   />
//                 </Box>
//               </div>
//             </div>

//             <div className="row mb-2">
//               <div className="col-md-6">
//                 <Box className="fieldWidth">
//                   <FileUpload
//                     title="Registration Number"
//                     error={errorRegisterFile}
//                     onChange={selectedRegisterFile}
//                     helperText="This field is required."
//                   />
//                 </Box>
//               </div>
//               <div className="col-md-6">
//                 <Box className="fieldWidth">
//                   <FileUpload
//                     title="Other Documents"
//                     onChange={selectedDocumentFile}
//                     error={errorDocumentFile}
//                     helperText="This field is required."
//                   />
//                 </Box>
//               </div>
//             </div>

//             <CustomButton onClick={submit} fullWidth>
//               Register
//             </CustomButton>
//           </Box>
//         </>
//       )}
//     </>
//   );
// }

import { useEffect, useState } from "react";
import {
  TextField,
  Typography,
  Box,
  Select,
  MenuItem,
  FormControl,
  FormHelperText,
  Avatar,
  Modal,
} from "@mui/material";
import { toast } from "react-toastify";
import { login } from "../../redux/authSlices";
import FileUpload from "../fileUpload";
import "./style.css";
import apiClient from "../../api/apiClient";
import { useDispatch, useSelector } from "react-redux";
import CustomButton from "../atoms/customButton";
import HourglassEmptyIcon from "@mui/icons-material/HourglassEmpty";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import AssignmentIndIcon from "@mui/icons-material/AssignmentInd";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import HourglassBottomIcon from "@mui/icons-material/HourglassBottom";
import HighlightOffIcon from '@mui/icons-material/HighlightOff';
// Modal style
const modalStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 4,
  borderRadius: 2,
  textAlign: "center",
};

const getUserRole = (userType) => {
  switch (userType) {
    case 1:
      return "Admin";
    case 2:
      return "User";
    default:
      return "Guest";
  }
};

const CustomToast = ({ userData }) => (
  <Box
    sx={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
    }}
  >
    <Box sx={{ display: "flex", alignItems: "center" }}>
      <Avatar alt={userData?.username} sx={{ fontSize: "40px", mr: 1 }} />
      <Box sx={{ ml: 1 }}>
        <Typography variant="subtitle1" fontWeight="bold">
          {userData?.username}
        </Typography>
        <Typography variant="body2" sx={{ color: "gray", fontSize: "small" }}>
          {getUserRole(Number(userData?.usertype))}
        </Typography>
      </Box>
    </Box>
  </Box>
);

export default function FormCard(props) {
  const { tab, setTab } = props;

  const dispatch = useDispatch();
  const { error } = useSelector((state) => state.auth);
  const [role, setRole] = useState("");
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [gender, setGender] = useState("");
  const [location, setLocation] = useState("");
  const [profileFile, setProfileFile] = useState(null);
  const [certificateFile, setCertificateFile] = useState(null);
  const [registerFile, setRegisterFile] = useState(null);
  const [documentFile, setDocumentFile] = useState(null);
  const [errorProfileFile, setErrorProfileFile] = useState("");
  const [errorRegisterFile, setErrorRegisterFile] = useState("");
  const [errorDocumentFile, setErrorDocumentFile] = useState("");
  const [errorCertificateFile, setErrorCertificateFile] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorUserName, setErrorUserName] = useState("");
  const [errorFullName, setErrorFullName] = useState("");
  const [errorPassword, setErrorPassword] = useState("");
  const [errorEmail, setErrorEmail] = useState("");
  const [errorRole, setErrorRole] = useState("");
  const [errorGender, setErrorGender] = useState("");
  const [errorLocation, setErrorLocation] = useState("");
  const [errorConfirmPassword, setErrorConfirmPassword] = useState("");
  const [verificationModalOpen, setVerificationModalOpen] = useState(true);
  const [verificationStatus, setVerificationStatus] = useState("pending");
  const [verificationTimer, setVerificationTimer] = useState(null);
  const [userData, setUserData] = useState({});
  const [roles, setRoles] = useState([]);
  const [locations, setLocations] = useState([]);

  // Fetch roles and locations on component mount
  useEffect(() => {
    const fetchRoles = async () => {
      try {
        const response = await apiClient.get("users/user/roles/");
        setRoles(response.data || []);
      } catch (error) {
        toast.error("Failed to fetch roles. Please try again.");
        console.error("Error fetching roles:", error);
      }
    };

    const fetchLocations = async () => {
      try {
        const response = await apiClient.get("users/user/locations/");
        setLocations(response.data || []);
      } catch (error) {
        toast.error("Failed to fetch locations. Please try again.");
        console.error("Error fetching locations:", error);
      }
    };

    fetchRoles();
    fetchLocations();
  }, []);


  // Verification status check
  useEffect(() => {
    const registrationTime = localStorage.getItem("registrationTime");

    if (userData?.status === 1) {
      if (registrationTime) {
        const now = new Date();
        const registeredDate = new Date(registrationTime);
        const diffInHours = (now - registeredDate) / (1000 * 60 * 60);

        if (diffInHours >= 24) {
          setVerificationStatus("verified");
        } else {
          setVerificationStatus("pending");
        }
      } else {
        setVerificationStatus("verified");
      }
    } else {
      setVerificationStatus("pending");
    }
  }, [userData]);

  const selectedRole = (e) => {
    setRole(e.target.value);
    setErrorRole("");
  };

  const selectedLocation = (e) => {
    setLocation(e.target.value);
    setErrorLocation("");
  };

  const selectedGender = (e) => {
    setGender(e.target.value);
    setErrorGender("");
  };

  const onChangeEmail = (e) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    setEmail(e.target.value);
    if (!emailRegex.test(e.target.value)) {
      setErrorEmail("Please enter a valid email address.");
    } else {
      setErrorEmail("");
    }
  };

  const selectedProfileFile = (e) => {
    setProfileFile(e.target.files[0]);
    setErrorProfileFile("");
  };

  const selectedCertificateFile = (e) => {
    setCertificateFile(e.target.files[0]);
    setErrorCertificateFile("");
  };

  const selectedRegisterFile = (e) => {
    setRegisterFile(e.target.files[0]);
    setErrorRegisterFile("");
  };

  const selectedDocumentFile = (e) => {
    setDocumentFile(e.target.files[0]);
    setErrorDocumentFile("");
  };

  const onChangeUserName = (e) => {
    setUserName(e.target.value);
    setErrorUserName("");
  };

  const onChangeFullName = (e) => {
    setFullName(e.target.value);
    setErrorFullName("");
  };

  const onChangePassword = (e) => {
    setPassword(e.target.value);
    setErrorPassword("");
  };

  const onChangeConfirmPassword = (e) => {
    setConfirmPassword(e.target.value);
    setErrorConfirmPassword("");
  };

  const submit = async () => {
    if (tab === "login") {
      let valid = true;
      if (userName === "") {
        valid = false;
        setErrorUserName("Please enter the User Name");
      }
      if (valid) {
        const payload = {
          username: userName,
          id_varcher: null,
        };
        const response = await dispatch(login(payload));
        if (response?.meta?.requestStatus === "fulfilled") {
          const userData = response.payload.userData;
          toast(<CustomToast userData={userData} />);
        }
      }
    } else {
      let valid = true;
      if (email === "" || errorEmail !== "") {
        valid = false;
        setErrorEmail("Please enter a valid email address.");
      }
      if (role === "") {
        valid = false;
        setErrorRole("Please select your Role");
      }
      if (gender === "") {
        valid = false;
        setErrorGender("Please select your Gender");
      }
      if (location === "") {
        valid = false;
        setErrorLocation("Please select your Location");
      }
      if (fullName === "") {
        valid = false;
        setErrorFullName("Please enter the Full Name");
      }
      if (!certificateFile) {
        valid = false;
        setErrorCertificateFile("Please upload your certificate");
      }
      if (!profileFile) {
        valid = false;
        setErrorProfileFile("Please upload your profile picture");
      }
      if (!registerFile) {
        valid = false;
        setErrorRegisterFile("Please upload your registration document");
      }
      if (!documentFile) {
        valid = false;
        setErrorDocumentFile("Please upload your other documents");
      }
      if (valid) {
        const formData = new FormData();
        formData.append("fullname", fullName);
        formData.append("username", userName);
        formData.append("email", email);
        formData.append("gender", gender);
        // Assuming location and role are numbers like 1, 2, etc.
        formData.append("location1", JSON.stringify([location]));
        formData.append("userrole1", JSON.stringify([role]));

        formData.append("profile", profileFile);
        formData.append("certificate", certificateFile);
        formData.append("register", registerFile);
        formData.append("document", documentFile);

        try {
          const response = await apiClient.post("/users/user/create_user", formData, {
            headers: {
              "Content-Type": "multipart/form-data",  // optional: Axios will auto-detect
            },
          });
          if (response?.data?.status) {
            toast.success("Registration submitted for verification!");
            setVerificationModalOpen(true);
            setUserData(response.data.user);
            localStorage.setItem("registrationTime", new Date().toISOString());
          }
        } catch (error) {
          toast.error("Registration failed. Please try again.");
        }
      }
    }
  };

  const reset = () => {
    setRole("");
    setUserName("");
    setPassword("");
    setFullName("");
    setEmail("");
    setConfirmPassword("");
    setGender("");
    setLocation("");
    setProfileFile(null);
    setCertificateFile(null);
    setRegisterFile(null);
    setDocumentFile(null);
    setErrorFullName("");
    setErrorUserName("");
    setErrorPassword("");
    setErrorEmail("");
    setErrorConfirmPassword("");
    setErrorRole("");
    setErrorGender("");
    setErrorLocation("");
    setErrorProfileFile("");
    setErrorCertificateFile("");
    setErrorRegisterFile("");
    setErrorDocumentFile("");
    setVerificationStatus("pending");
  };

  useEffect(() => {
    return () => {
      if (verificationTimer) {
        clearTimeout(verificationTimer);
      }
    };
  }, [verificationTimer]);

  useEffect(() => {
    reset();
  }, [tab]);

  const handleclose = () => {
    setVerificationModalOpen(false)
    setTab("login")
  }
  return (
    <>
      <Modal
        open={verificationModalOpen}
        onClose={() => {
          if (verificationStatus === "verified") {
            setVerificationModalOpen(false);
          }
        }}
        aria-labelledby="verification-modal-title"
        aria-describedby="verification-modal-description"
      >
        <Box
          sx={{
            ...modalStyle,
            width: 400,
            height: 280,
            p: 4,
            bgcolor: "background.paper",
            borderRadius: 10,
            boxShadow: 24,
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            // transition: "all 0.6s ease",
            // "&:hover": {
            //   transform: "scale(1.01)",
            //   boxShadow: 10,
            //   cursor: "default",
            // },
          }}
        >
          {verificationStatus === "pending" ? (

            <>
              <div style={{ display: 'flex', width: "100%" }}>
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "flex-end",
                  width: "100%",
                  marginBottom: "45px",
                }}
                >
                  <CustomButton onClick={handleclose}>
                    <HighlightOffIcon />
                  </CustomButton>
                </div>
              </div>
              {/* <CircularProgress color="warning" sx={{ mb: 2 }} />  */}
              <div
                style={{
                  position: "relative",
                  top: "0px",
                  left: "0%",
                  maxWidth: "200px",
                  width: "100%",
                  height: "30px",
                  background: "linear-gradient(to right, white, black)",
                  backgroundSize: "200% 100%",
                  animation: "gradientAnimation 10s linear infinite reverse",
                  animationDelay: "2s",
                  borderRadius: "10px",
                  boxShadow: "0 0 3px",
                }}
              >

                <p
                  style={{
                    color: "white",
                    mixBlendMode: "difference",
                    textAlign: "center",
                    margin: "0",
                    fontSize: "12px",
                    lineHeight: "30px",
                    fontFamily: "Arial, Helvetica, sans-serif",
                    textShadow: "0 0 3px",
                    padding: "0",
                    letterSpacing: "5px",
                  }}
                >
                  In Progress<span></span>
                </p>
                <style>
                  {`
                    @keyframes gradientAnimation {
                      0% { background-position: 0; }
                      100% { background-position: 200% 0; }
                    }
                  `}
                </style>
              </div>
              <br />
              <Typography
                variant="h6"
                gutterBottom
                sx={{ display: "flex", alignItems: "center", gap: 1 }}
              >
                <HourglassBottomIcon color="warning" />
                Account Verification in Progress
              </Typography>
              <Typography
                sx={{ mb: 1, display: "flex", alignItems: "center", gap: 1 }}
              >
                <InfoOutlinedIcon color="info" />
                Your registration is under review by our team.
              </Typography>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{
                  mt: 1,
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  justifyContent: "center",
                }}
              >
                <HourglassEmptyIcon color="warning" />
                Please come back after{" "}
                <Box component="span" sx={{ fontWeight: "bold", color: "red", mx: 0.5 }}>
                  24 hours
                </Box>{" "}
                to check your account status.
              </Typography>
              <Typography
                sx={{
                  mt: 2,
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  justifyContent: "center",
                }}
              >
                <AssignmentIndIcon color="primary" />
                <strong>Registration ID:</strong>{" "}
                <Box component="span" sx={{ ml: 0.5 }}>
                  {userData?.id_varcher}
                </Box>
              </Typography>
            </>
          ) : (
            <>

              <CheckCircleOutlineIcon color="success" sx={{ fontSize: 60, mb: 2 }} />
              <Typography variant="h6" color="success.main" gutterBottom>
                Account Verified!
              </Typography>
              <Typography sx={{ mb: 2 }}>
                Your account has been verified successfully.
              </Typography>
              <CustomButton
                fullWidth
                onClick={() => {
                  setVerificationModalOpen(false);
                  setTab("login");
                  localStorage.removeItem("registrationTime");
                }}
              >
                Go to Login
              </CustomButton>
            </>
          )}
        </Box>
      </Modal>

      {tab === "login" ? (
        <>
          <Typography variant="h5" fontWeight={700} sx={{ textAlign: "center" }}>
            Welcome back
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ textAlign: "center" }}>
            Sign in to access your account
          </Typography>
          <Box component="form" noValidate autoComplete="off" className="formField">
            <Box mb={2}>
              <label className="fw-semibold d-block text-start mb-1">Username</label>
              <TextField
                fullWidth
                variant="outlined"
                value={userName}
                onChange={onChangeUserName}
                placeholder="Enter your username"
                InputLabelProps={{ shrink: false }}
                error={!!errorUserName}
                helperText={errorUserName}
                sx={{ "& .MuiInputBase-input": { padding: "10px" } }}
              />
            </Box>
            {error && (
              <Typography fontSize="12px" color="error" textAlign="center" mt={2}>
                {error}
              </Typography>
            )}
            <CustomButton fullWidth onClick={submit}>
              Sign In
            </CustomButton>
            <Box className="text-center m-3">
              <a href="#" className="fw-bold text-decoration-none text-primary">
                Forget password?
              </a>
            </Box>
          </Box>
        </>
      ) : (
        <>
          <Typography variant="h5" fontWeight={700} sx={{ textAlign: "center" }}>
            Create an account
          </Typography>
          <Box component="form" noValidate autoComplete="off" className="formField">
            <Box className="fieldWidth">
              <label className="fw-semibold d-block text-start mb-1">Full Name</label>
              <TextField
                fullWidth
                placeholder="Enter your full name"
                variant="outlined"
                value={fullName}
                onChange={onChangeFullName}
                error={!!errorFullName}
                helperText={errorFullName}
                InputLabelProps={{ shrink: false }}
                sx={{ "& .MuiInputBase-input": { padding: "10px" } }}
              />
            </Box>
            <div className="row">
              <div className="col-md-6">
                <Box className="fieldWidth">
                  <label className="fw-semibold d-block text-start mb-1">User Name</label>
                  <TextField
                    fullWidth
                    placeholder="Enter your user name"
                    value={userName}
                    onChange={onChangeUserName}
                    variant="outlined"
                    InputLabelProps={{ shrink: false }}
                    error={!!errorUserName}
                    helperText={errorUserName}
                    sx={{ "& .MuiInputBase-input": { padding: "10px" } }}
                  />
                </Box>
              </div>
              <div className="col-md-6 fieldWidth">
                <FormControl fullWidth error={!!errorGender}>
                  <label className="fw-semibold d-block text-start mb-1">Select Gender</label>
                  <Select
                    labelId="gender-label"
                    value={gender}
                    onChange={selectedGender}
                    variant="outlined"
                    displayEmpty
                    sx={{ "& .MuiSelect-select": { padding: "10px" } }}
                  >
                    <MenuItem value="" disabled>
                      Choose your Gender
                    </MenuItem>
                    <MenuItem value="male">Male</MenuItem>
                    <MenuItem value="female">Female</MenuItem>
                    <MenuItem value="others">Others</MenuItem>
                  </Select>
                  {errorGender && <FormHelperText>{errorGender}</FormHelperText>}
                </FormControl>
              </div>
            </div>
            <Box className="fieldWidth">
              <label className="fw-semibold d-block text-start mb-1">Email</label>
              <TextField
                fullWidth
                type="email"
                onChange={onChangeEmail}
                placeholder="Enter your email"
                variant="outlined"
                value={email}
                InputLabelProps={{ shrink: false }}
                error={!!errorEmail}
                helperText={errorEmail}
                sx={{ "& .MuiInputBase-input": { padding: "10px" } }}
              />
            </Box>
            <div className="row">
              <div className="col-md-6 fieldWidth">
                <FormControl fullWidth error={!!errorRole}>
                  <label className="fw-semibold d-block text-start mb-1">Select Role</label>
                  <Select
                    labelId="role-label"
                    value={role}
                    onChange={selectedRole}
                    variant="outlined"
                    displayEmpty
                    sx={{ "& .MuiSelect-select": { padding: "10px" } }}
                  >
                    <MenuItem value="" disabled>
                      Choose your role
                    </MenuItem>
                    {roles.map((role) => (
                      <MenuItem key={role.id} value={role.id}>
                        {role.name}
                      </MenuItem>
                    ))}
                  </Select>
                  {errorRole && <FormHelperText>{errorRole}</FormHelperText>}
                </FormControl>
              </div>
              <div className="col-md-6 fieldWidth">
                <FormControl fullWidth error={!!errorLocation}>
                  <label className="fw-semibold d-block text-start mb-1">Preferred Location</label>
                  <Select
                    labelId="location-label"
                    value={location}
                    onChange={selectedLocation}
                    variant="outlined"
                    displayEmpty
                    sx={{ "& .MuiSelect-select": { padding: "10px" } }}
                  >
                    <MenuItem value="" disabled>
                      Choose your location
                    </MenuItem>
                    {locations.map((location) => (
                      <MenuItem key={location.id} value={location.id}>
                        {location.name}
                      </MenuItem>
                    ))}
                  </Select>
                  {errorLocation && <FormHelperText>{errorLocation}</FormHelperText>}
                </FormControl>
              </div>
            </div>
            <div className="row">
              <div className="col-md-6">
                <Box className="fieldWidth">
                  <FileUpload
                    title="Upload Profile"
                    error={errorProfileFile}
                    onChange={selectedProfileFile}
                    helperText="This field is required."
                  />
                </Box>
              </div>
              <div className="col-md-6">
                <Box className="fieldWidth">
                  <FileUpload
                    title="Certificates"
                    onChange={selectedCertificateFile}
                    error={errorCertificateFile}
                    helperText="This field is required."
                  />
                </Box>
              </div>
            </div>
            <div className="row mb-2">
              <div className="col-md-6">
                <Box className="fieldWidth">
                  <FileUpload
                    title="Registration Number"
                    error={errorRegisterFile}
                    onChange={selectedRegisterFile}
                    helperText="This field is required."
                  />
                </Box>
              </div>
              <div className="col-md-6">
                <Box className="fieldWidth">
                  <FileUpload
                    title="Other Documents"
                    onChange={selectedDocumentFile}
                    error={errorDocumentFile}
                    helperText="This field is required."
                  />
                </Box>
              </div>
            </div>
            <CustomButton onClick={submit} fullWidth>
              Register
            </CustomButton>
          </Box>
        </>
      )}
    </>
  );
}