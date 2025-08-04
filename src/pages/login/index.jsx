
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  Tabs,
  Tab,
  Box,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  IconButton,
  Drawer,
  useMediaQuery,
  useTheme,
  Modal,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import AspectRatioOutlinedIcon from '@mui/icons-material/AspectRatioOutlined';
import CropFreeOutlinedIcon from '@mui/icons-material/CropFreeOutlined';

import CloseIcon from "@mui/icons-material/Close";
import image from "../../assets/image.png";
import chat from "../../assets/chat.png";
import FormCard from "../../components/formcard";
import { logout } from "../../redux/authSlices";
import { login } from "../../redux/authSlices";
import "./style.css";
import JobCarousel from "../../components/jobCarousel";
import CustomButton from "../../components/atoms/customButton";

export default function LoginCard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated } = useSelector((state) => state.auth);
  const { baseURL } = useSelector((state) => state.user);
  const userData = useSelector((state) => state.user.userData);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("lg"));

  const [tab, setTab] = useState("login");
  const [displayJobs, setDisplayJobs] = useState(false);
  const [showProfileInput, setShowProfileInput] = useState(false);
  const [profileCheckValue, setProfileCheckValue] = useState("");
  const [openDialog, setOpenDialog] = useState(false);
  const [openMobileForm, setOpenMobileForm] = useState(false);
  const [openRegisterModal, setOpenRegisterModal] = useState(false);
const [disableForm, setDisableForm] = useState(false);
  const handleTabChange = (_e, newValue) => setTab(newValue);

  const viewAllJobs = () => setDisplayJobs(true);

  const handleProfileCheck = async () => {
    const trimmed = profileCheckValue.trim();
    if (!trimmed) {
      alert("Please enter an ID or Voucher ID.");
      return;
    }

    try {
      const payload = {
        username: null,
        password: null,
        id_varcher: trimmed,
      };

      const response = await dispatch(login(payload));
      console.log(response);
      
      if (response?.meta?.requestStatus === "fulfilled") {
        const userData = response.payload.userData;
        toast(<CustomToast userData={userData} />);
      }
    } catch (error) {
      console.error("Error while fetching user:", error);
    }
  };

  const handleRegisterSuccess = () => {
    setOpenDialog(true);
    setTab("login");
    setOpenRegisterModal(false); // Close register modal after success
  };

  const handleMenuClick = () => {
    if (tab === "register") {
      setOpenRegisterModal(true);
    } else {
      setOpenMobileForm(true);
    }
  };

  useEffect(() => {
    if (isAuthenticated && baseURL) {
      navigate(baseURL);
    } else if (!isAuthenticated) {
      dispatch(logout());
    }
  }, [dispatch, isAuthenticated, navigate, baseURL]);

  return (
    <div className="container-fluid">
      {/* Mobile Menu Button */}
      {isMobile && (
        <IconButton
          onClick={handleMenuClick}
          sx={{
            position: "fixed",
            right: 16,
            top: 16,
            zIndex: 1200,
            backgroundColor: "white",
            boxShadow: 2,
          }}
        >
          {/* <MenuIcon /> */}
          {/* <AspectRatioOutlinedIcon /> */}
          <CropFreeOutlinedIcon />
        </IconButton>
      )}

      <div className="row align-items-center gap-4">
        <div className="col-lg-8 leftcard">
          <div className="row align-items-center">
            <div className="col-md-6">
              <h1 className="fw-bold p-5">
                Find <span className="text-primary">medical</span> jobs that
                match your <span className="text-primary">experience</span>
              </h1>
            </div>
            <div className="col-md-6">
              <img src={chat} alt="Chat" className="img-fluid image-3d-hover" />
            </div>
            <div className="col-md-6">
              <img src={image} alt="3D Character" className="img-fluid image-3d-hover" />
            </div>
            <div className="col-md-6 mb-4">
              <p className="fw-semibold track" style={{ fontSize: "24px", textAlign: "left" }}>
                Download our locum guide to fast track your locum work today!
              </p>
              <CustomButton
                className="mb-3"
                sx={{
                  backgroundColor: "warning.main",
                  px: 4,
                  py: 1,
                  width: "100%",
                  borderRadius: "50px",
                  fontSize: "18px",
                }}
              >
                DOWNLOAD FREE GUIDE
              </CustomButton>
            </div>
          </div>

          {!displayJobs ? (
            <div className="text-center mt-3 jobArea" style={{ backgroundColor: "#e8e7e5" }}>
              <h2 className="text-muted p-1">
                Discover the latest doctor jobs tailored to your career goals.
              </h2>
              <CustomButton
                variant="outlined"
                color="warning"
                className="mb-3 mt-4"
                onClick={viewAllJobs}
                sx={{
                  px: 4,
                  py: 1,
                  borderRadius: "50px",
                  fontWeight: 700,
                  fontSize: "14px",
                }}
              >
                VIEW ALL JOBS
              </CustomButton>
            </div>
          ) : (
            <JobCarousel />
          )}
        </div>

        {/* Desktop Form Card */}
        {!isMobile && (
          <div className="col-lg-4" id="formCard">
            <Box>
              <Box p={2}>
                <Tabs
                  value={tab}
                  onChange={handleTabChange}
                  TabIndicatorProps={{ style: { display: "none" } }}
                  sx={{ minHeight: "unset" }}
                >
                  <Tab
                    label="Login"
                    value="login"
                    sx={{
                      textTransform: "none",
                      fontWeight: "bold",
                      backgroundColor: tab === "login" ? "#fff" : "transparent",
                      borderRadius: "8px",
                      px: 3,
                      py: 1,
                      minHeight: "unset",
                      color: "#000",
                      width: "50%",
                    }}
                  />
                  <Tab
                    label="Register"
                    value="register"
                    sx={{
                      textTransform: "none",
                      fontWeight: "bold",
                      backgroundColor: tab === "register" ? "#fff" : "transparent",
                      borderRadius: "8px",
                      px: 3,
                      py: 1,
                      minHeight: "unset",
                      color: "#000",
                      width: "50%",
                    }}
                  />
                  <IconButton
          onClick={handleMenuClick}
          sx={{
            position: "fixed",
            right: 16,
            top: 16,
            zIndex: 1200,
            backgroundColor: "white",
            boxShadow: 2,
          }}
        >
          {/* <MenuIcon /> */}
          {/* <AspectRatioOutlinedIcon /> */}
          <CropFreeOutlinedIcon />
        </IconButton>
                </Tabs>

                <Box px={3} mt={2} display="flex" justifyContent="flex-end">
                  <p
                    style={{
                      cursor: "pointer",
                      color: "#1976d2",
                      textDecoration: "underline",
                      fontWeight: "bold",
                      margin: 0,
                    }}
                    onClick={() => setShowProfileInput(!showProfileInput)
                      
                    }
                  >
                    Check Status
                  </p>
                </Box>

                {showProfileInput && (
                  <Box mt={2} px={3} display="flex" gap={1}>
                    <TextField
                      fullWidth
                      variant="outlined"
                      placeholder="Enter Voucher ID"
                      value={profileCheckValue}
                      onChange={(e) => setProfileCheckValue(e.target.value)}
                    />
                    <CustomButton onClick={handleProfileCheck}>Check</CustomButton>
                  </Box>
                )}
              </Box>

              <Box>
                <FormCard tab={tab} setTab={setTab} onRegisterSuccess={handleRegisterSuccess} />
              </Box>
            </Box>
          </div>
        )}

        {/* Mobile Drawer for Form Card (Login) */}
        {tab === "login" && (
          <Drawer
            anchor="right"
            open={openMobileForm}
            onClose={() => setOpenMobileForm(false)}
            PaperProps={{
              sx: {
                width: "100%",
                maxWidth: "400px",
                backgroundColor: "background.paper",
                p: 2,
              },
            }}
          >
            <Box display="flex" justifyContent="flex-end">
              <IconButton onClick={() => setOpenMobileForm(false)}>
                <CloseIcon />
              </IconButton>
            </Box>
            
            <Box p={2}>
              <Tabs
                value={tab}
                onChange={handleTabChange}
                TabIndicatorProps={{ style: { display: "none" } }}
                sx={{ minHeight: "unset" }}
              >
                <Tab
                  label="Login"
                  value="login"
                  sx={{
                    textTransform: "none",
                    fontWeight: "bold",
                    backgroundColor: tab === "login" ? "#fff" : "transparent",
                    borderRadius: "8px",
                    px: 3,
                    py: 1,
                    minHeight: "unset",
                    color: "#000",
                    width: "50%",
                  }}
                />
                <Tab
                  label="Register"
                  value="register"
                  onClick={() => {
                    setOpenMobileForm(false);
                    setOpenRegisterModal(true);
                  }}
                  sx={{
                    textTransform: "none",
                    fontWeight: "bold",
                    backgroundColor: tab === "register" ? "#fff" : "transparent",
                    borderRadius: "8px",
                    px: 3,
                    py: 1,
                    minHeight: "unset",
                    color: "#000",
                    width: "50%",
                  }}
                />
              </Tabs>

              <Box px={3} mt={2} display="flex" justifyContent="flex-end">
                <p
                  style={{
                    cursor: "pointer",
                    color: "#1976d2",
                    textDecoration: "underline",
                    fontWeight: "bold",
                    margin: 0,
                  }}
                  onClick={() => setShowProfileInput(!showProfileInput)}
                >
                  Check Status
                </p>
              </Box>

              {showProfileInput && (
                <Box mt={2} px={3} display="flex" gap={1}>
                  <TextField
                    fullWidth
                    variant="outlined"
                    placeholder="Enter Voucher ID"
                    value={profileCheckValue}
                    onChange={(e) => setProfileCheckValue(e.target.value)}
                  />
                  <CustomButton onClick={handleProfileCheck}>Go</CustomButton>
                </Box>
              )}
            </Box>

            <Box px={2}>
              <FormCard tab={tab} setTab={setTab} onRegisterSuccess={handleRegisterSuccess} />
            </Box>
          </Drawer>
        )}

        {/* Register Modal */}
<Modal
  open={openRegisterModal}
  onClose={() => setOpenRegisterModal(false)}
  aria-labelledby="register-modal-title"
  sx={{
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backdropFilter: "blur(3px)",
    outline: "none",
  }}
>
  <Box
    sx={{
      width: "90vw",
      maxWidth: "850px",
      bgcolor: "background.paper",
      boxShadow: 24,
      p: 4,
      borderRadius: 2,
      outline: "none",
      overflowY: "auto",
      maxHeight: "110vh",
    }}
  >
    {/* Modal Header */}
    <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
      <DialogTitle id="register-modal-title" sx={{ p: 0, flex: 1 }}>
        Register
      </DialogTitle>

      <Box display="flex" alignItems="center" gap={2}>
        <p
          onClick={() => setShowProfileInput((prev) => !prev)}
          style={{
            cursor: "pointer",
            color: "#1976d2",
            textDecoration: "underline",
            fontWeight: "bold",
            margin: 0,
            fontSize: "14px",
          }}
        >
          Check Status
        </p>
        <IconButton onClick={() => setOpenRegisterModal(false)}>
          <CloseIcon />
        </IconButton>
      </Box>
    </Box>

    {/* Voucher ID Input */}
    {showProfileInput && (
      <Box mt={2} display="flex" gap={1}>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Enter Voucher ID"
          value={profileCheckValue}
          onChange={(e) => setProfileCheckValue(e.target.value)}
        />
        <CustomButton
          onClick={() => {
            handleProfileCheck();
            setDisableForm(true); // 🔒 Disable form on check
          }}
        >
          Check
        </CustomButton>
      </Box>
    )}

    {/* Registration Form (disabled via props) */}
    <FormCard
      tab="register"
      setTab={setTab}
      onRegisterSuccess={handleRegisterSuccess}
      isModal={true}
      disabled={disableForm} // 👈 Pass the disabled prop
    />
  </Box>
</Modal>



      </div>

      {/* Registration Success Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>Registration Successful</DialogTitle>
        <DialogContent>
          Your documents will be verified within <strong>48 hours</strong>. You can login once your account is approved.
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)} color="primary">
            OK
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}

// import { useState, useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import {
//   Tabs,
//   Tab,
//   Box,
//   TextField,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   Button,
//   IconButton,
//   Drawer,
//   useMediaQuery,
//   useTheme,
//   Modal,
// } from "@mui/material";
// import MenuIcon from "@mui/icons-material/Menu";
// import AspectRatioOutlinedIcon from '@mui/icons-material/AspectRatioOutlined';
// import CropFreeOutlinedIcon from '@mui/icons-material/CropFreeOutlined';

// import CloseIcon from "@mui/icons-material/Close";
// import image from "../../assets/image.png";
// import chat from "../../assets/chat.png";
// import FormCard from "../../components/formcard";
// import { logout } from "../../redux/authSlices";
// import { login } from "../../redux/authSlices";
// import "./style.css";
// import JobCarousel from "../../components/jobCarousel";
// import CustomButton from "../../components/atoms/customButton";

// export default function LoginCard() {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const { isAuthenticated } = useSelector((state) => state.auth);
//   const userData = useSelector((state) => state.user.userData);
//   const theme = useTheme();
//   const isMobile = useMediaQuery(theme.breakpoints.down("lg"));

//   const [tab, setTab] = useState("login");
//   const [displayJobs, setDisplayJobs] = useState(false);
//   const [showProfileInput, setShowProfileInput] = useState(false);
//   const [profileCheckValue, setProfileCheckValue] = useState("");
//   const [openDialog, setOpenDialog] = useState(false);
//   const [openMobileForm, setOpenMobileForm] = useState(false);
//   const [openRegisterModal, setOpenRegisterModal] = useState(false);
//   const [disableForm, setDisableForm] = useState(false);

//   const handleTabChange = (_e, newValue) => setTab(newValue);

//   const viewAllJobs = () => setDisplayJobs(true);

//   const handleProfileCheck = async () => {
//     const trimmed = profileCheckValue.trim();
//     if (!trimmed) {
//       alert("Please enter an ID or Voucher ID.");
//       return;
//     }

//     try {
//       const payload = {
//         username: null,
//         password: null,
//         id_varcher: trimmed,
//       };

//       const response = await dispatch(login(payload));
//       if (response?.meta?.requestStatus === "fulfilled") {
//         const userData = response.payload.userData;
//         toast(<CustomToast userData={userData} />);
//       }
//     } catch (error) {
//       console.error("Error while fetching user:", error);
//     }
//   };

//   const handleRegisterSuccess = () => {
//     setOpenDialog(true);
//     setTab("login");
//     setOpenRegisterModal(false);
//   };

//   const handleMenuClick = () => {
//     if (tab === "register") {
//       setOpenRegisterModal(true);
//     } else {
//       setOpenMobileForm(true);
//     }
//   };

//   useEffect(() => {
//     if (isAuthenticated) {
//       // Check if userData exists and has a role
//       if (userData && userData.role) {
//         // Navigate to UserDashboard regardless of role
//         navigate("/UserDashboard");
//       }
//     } else {
//       dispatch(logout());
//     }
//   }, [dispatch, isAuthenticated, navigate, userData]);

//   return (
//     <div className="container-fluid">
//       {/* Mobile Menu Button */}
//       {isMobile && (
//         <IconButton
//           onClick={handleMenuClick}
//           sx={{
//             position: "fixed",
//             right: 16,
//             top: 16,
//             zIndex: 1200,
//             backgroundColor: "white",
//             boxShadow: 2,
//           }}
//         >
//           <CropFreeOutlinedIcon />
//         </IconButton>
//       )}

//       <div className="row align-items-center gap-4">
//         <div className="col-lg-8 leftcard">
//           <div className="row align-items-center">
//             <div className="col-md-6">
//               <h1 className="fw-bold p-5">
//                 Find <span className="text-primary">medical</span> jobs that
//                 match your <span className="text-primary">experience</span>
//               </h1>
//             </div>
//             <div className="col-md-6">
//               <img src={chat} alt="Chat" className="img-fluid image-3d-hover" />
//             </div>
//             <div className="col-md-6">
//               <img src={image} alt="3D Character" className="img-fluid image-3d-hover" />
//             </div>
//             <div className="col-md-6 mb-4">
//               <p className="fw-semibold track" style={{ fontSize: "24px", textAlign: "left" }}>
//                 Download our locum guide to fast track your locum work today!
//               </p>
//               <CustomButton
//                 className="mb-3"
//                 sx={{
//                   backgroundColor: "warning.main",
//                   px: 4,
//                   py: 1,
//                   width: "100%",
//                   borderRadius: "50px",
//                   fontSize: "18px",
//                 }}
//               >
//                 DOWNLOAD FREE GUIDE
//               </CustomButton>
//             </div>
//           </div>

//           {!displayJobs ? (
//             <div className="text-center mt-3 jobArea" style={{ backgroundColor: "#e8e7e5" }}>
//               <h2 className="text-muted p-1">
//                 Discover the latest doctor jobs tailored to your career goals.
//               </h2>
//               <CustomButton
//                 variant="outlined"
//                 color="warning"
//                 className="mb-3 mt-4"
//                 onClick={viewAllJobs}
//                 sx={{
//                   px: 4,
//                   py: 1,
//                   borderRadius: "50px",
//                   fontWeight: 700,
//                   fontSize: "14px",
//                 }}
//               >
//                 VIEW ALL JOBS
//               </CustomButton>
//             </div>
//           ) : (
//             <JobCarousel />
//           )}
//         </div>

//         {/* Desktop Form Card */}
//         {!isMobile && (
//           <div className="col-lg-4" id="formCard">
//             <Box>
//               <Box p={2}>
//                 <Tabs
//                   value={tab}
//                   onChange={handleTabChange}
//                   TabIndicatorProps={{ style: { display: "none" } }}
//                   sx={{ minHeight: "unset" }}
//                 >
//                   <Tab
//                     label="Login"
//                     value="login"
//                     sx={{
//                       textTransform: "none",
//                       fontWeight: "bold",
//                       backgroundColor: tab === "login" ? "#fff" : "transparent",
//                       borderRadius: "8px",
//                       px: 3,
//                       py: 1,
//                       minHeight: "unset",
//                       color: "#000",
//                       width: "50%",
//                     }}
//                   />
//                   <Tab
//                     label="Register"
//                     value="register"
//                     sx={{
//                       textTransform: "none",
//                       fontWeight: "bold",
//                       backgroundColor: tab === "register" ? "#fff" : "transparent",
//                       borderRadius: "8px",
//                       px: 3,
//                       py: 1,
//                       minHeight: "unset",
//                       color: "#000",
//                       width: "50%",
//                     }}
//                   />
//                 </Tabs>

//                 <Box px={3} mt={2} display="flex" justifyContent="flex-end">
//                   <p
//                     style={{
//                       cursor: "pointer",
//                       color: "#1976d2",
//                       textDecoration: "underline",
//                       fontWeight: "bold",
//                       margin: 0,
//                     }}
//                     onClick={() => setShowProfileInput(!showProfileInput)}
//                   >
//                     Check Status
//                   </p>
//                 </Box>

//                 {showProfileInput && (
//                   <Box mt={2} px={3} display="flex" gap={1}>
//                     <TextField
//                       fullWidth
//                       variant="outlined"
//                       placeholder="Enter Voucher ID"
//                       value={profileCheckValue}
//                       onChange={(e) => setProfileCheckValue(e.target.value)}
//                     />
//                     <CustomButton onClick={handleProfileCheck}>Check</CustomButton>
//                   </Box>
//                 )}
//               </Box>

//               <Box>
//                 <FormCard tab={tab} setTab={setTab} onRegisterSuccess={handleRegisterSuccess} />
//               </Box>
//             </Box>
//           </div>
//         )}

//         {/* Mobile Drawer for Form Card (Login) */}
//         {tab === "login" && (
//           <Drawer
//             anchor="right"
//             open={openMobileForm}
//             onClose={() => setOpenMobileForm(false)}
//             PaperProps={{
//               sx: {
//                 width: "100%",
//                 maxWidth: "400px",
//                 backgroundColor: "background.paper",
//                 p: 2,
//               },
//             }}
//           >
//             <Box display="flex" justifyContent="flex-end">
//               <IconButton onClick={() => setOpenMobileForm(false)}>
//                 <CloseIcon />
//               </IconButton>
//             </Box>
            
//             <Box p={2}>
//               <Tabs
//                 value={tab}
//                 onChange={handleTabChange}
//                 TabIndicatorProps={{ style: { display: "none" } }}
//                 sx={{ minHeight: "unset" }}
//               >
//                 <Tab
//                   label="Login"
//                   value="login"
//                   sx={{
//                     textTransform: "none",
//                     fontWeight: "bold",
//                     backgroundColor: tab === "login" ? "#fff" : "transparent",
//                     borderRadius: "8px",
//                     px: 3,
//                     py: 1,
//                     minHeight: "unset",
//                     color: "#000",
//                     width: "50%",
//                   }}
//                 />
//                 <Tab
//                   label="Register"
//                   value="register"
//                   onClick={() => {
//                     setOpenMobileForm(false);
//                     setOpenRegisterModal(true);
//                   }}
//                   sx={{
//                     textTransform: "none",
//                     fontWeight: "bold",
//                     backgroundColor: tab === "register" ? "#fff" : "transparent",
//                     borderRadius: "8px",
//                     px: 3,
//                     py: 1,
//                     minHeight: "unset",
//                     color: "#000",
//                     width: "50%",
//                   }}
//                 />
//               </Tabs>

//               <Box px={3} mt={2} display="flex" justifyContent="flex-end">
//                 <p
//                   style={{
//                     cursor: "pointer",
//                     color: "#1976d2",
//                     textDecoration: "underline",
//                     fontWeight: "bold",
//                     margin: 0,
//                   }}
//                   onClick={() => setShowProfileInput(!showProfileInput)}
//                 >
//                   Check Status
//                 </p>
//               </Box>

//               {showProfileInput && (
//                 <Box mt={2} px={3} display="flex" gap={1}>
//                   <TextField
//                     fullWidth
//                     variant="outlined"
//                     placeholder="Enter Voucher ID"
//                     value={profileCheckValue}
//                     onChange={(e) => setProfileCheckValue(e.target.value)}
//                   />
//                   <CustomButton onClick={handleProfileCheck}>Go</CustomButton>
//                 </Box>
//               )}
//             </Box>

//             <Box px={2}>
//               <FormCard tab={tab} setTab={setTab} onRegisterSuccess={handleRegisterSuccess} />
//             </Box>
//           </Drawer>
//         )}

//         {/* Register Modal */}
//         <Modal
//           open={openRegisterModal}
//           onClose={() => setOpenRegisterModal(false)}
//           aria-labelledby="register-modal-title"
//           sx={{
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center",
//             backdropFilter: "blur(3px)",
//             outline: "none",
//           }}
//         >
//           <Box
//             sx={{
//               width: "90vw",
//               maxWidth: "850px",
//               bgcolor: "background.paper",
//               boxShadow: 24,
//               p: 4,
//               borderRadius: 2,
//               outline: "none",
//               overflowY: "auto",
//               maxHeight: "110vh",
//             }}
//           >
//             {/* Modal Header */}
//             <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
//               <DialogTitle id="register-modal-title" sx={{ p: 0, flex: 1 }}>
//                 Register
//               </DialogTitle>

//               <Box display="flex" alignItems="center" gap={2}>
//                 <p
//                   onClick={() => setShowProfileInput((prev) => !prev)}
//                   style={{
//                     cursor: "pointer",
//                     color: "#1976d2",
//                     textDecoration: "underline",
//                     fontWeight: "bold",
//                     margin: 0,
//                     fontSize: "14px",
//                   }}
//                 >
//                   Check Status
//                 </p>
//                 <IconButton onClick={() => setOpenRegisterModal(false)}>
//                   <CloseIcon />
//                 </IconButton>
//               </Box>
//             </Box>

//             {/* Voucher ID Input */}
//             {showProfileInput && (
//               <Box mt={2} display="flex" gap={1}>
//                 <TextField
//                   fullWidth
//                   variant="outlined"
//                   placeholder="Enter Voucher ID"
//                   value={profileCheckValue}
//                   onChange={(e) => setProfileCheckValue(e.target.value)}
//                 />
//                 <CustomButton
//                   onClick={() => {
//                     handleProfileCheck();
//                     setDisableForm(true);
//                   }}
//                 >
//                   Check
//                 </CustomButton>
//               </Box>
//             )}

//             {/* Registration Form */}
//             <FormCard
//               tab="register"
//               setTab={setTab}
//               onRegisterSuccess={handleRegisterSuccess}
//               isModal={true}
//               disabled={disableForm}
//             />
//           </Box>
//         </Modal>
//       </div>

//       {/* Registration Success Dialog */}
//       <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
//         <DialogTitle>Registration Successful</DialogTitle>
//         <DialogContent>
//           Your documents will be verified within <strong>48 hours</strong>. You can login once your account is approved.
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={() => setOpenDialog(false)} color="primary">
//             OK
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </div>
//   );
// }

// import { useState, useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import {
//   Tabs,
//   Tab,
//   Box,
//   TextField,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   Button,
//   IconButton,
//   Drawer,
//   useMediaQuery,
//   useTheme,
//   Modal,
// } from "@mui/material";
// import MenuIcon from "@mui/icons-material/Menu";
// import AspectRatioOutlinedIcon from '@mui/icons-material/AspectRatioOutlined';
// import CropFreeOutlinedIcon from '@mui/icons-material/CropFreeOutlined';
// import CloseIcon from "@mui/icons-material/Close";
// import image from "../../assets/image.png";
// import chat from "../../assets/chat.png";
// import FormCard from "../../components/formcard";
// import { logout } from "../../redux/authSlices";
// import { login } from "../../redux/authSlices";
// import "./style.css";
// import JobCarousel from "../../components/jobCarousel";
// import CustomButton from "../../components/atoms/customButton";

// export default function LoginCard() {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const { isAuthenticated, username } = useSelector((state) => state.auth); // Added username
//   const theme = useTheme();
//   const isMobile = useMediaQuery(theme.breakpoints.down("lg"));

//   const [tab, setTab] = useState("login");
//   const [displayJobs, setDisplayJobs] = useState(false);
//   const [showProfileInput, setShowProfileInput] = useState(false);
//   const [profileCheckValue, setProfileCheckValue] = useState("");
//   const [openDialog, setOpenDialog] = useState(false);
//   const [openMobileForm, setOpenMobileForm] = useState(false);
//   const [openRegisterModal, setOpenRegisterModal] = useState(false);
//   const [disableForm, setDisableForm] = useState(false);

//   const handleTabChange = (_e, newValue) => setTab(newValue);

//   const viewAllJobs = () => setDisplayJobs(true);

//   const handleProfileCheck = async () => {
//     const trimmed = profileCheckValue.trim();
//     if (!trimmed) {
//       alert("Please enter an ID or Voucher ID.");
//       return;
//     }

//     try {
//       const payload = {
//         username: null,
//         password: null,
//         id_varcher: trimmed,
//       };

//       const response = await dispatch(login(payload));
//       if (response?.meta?.requestStatus === "fulfilled") {
//         // No userData handling, rely on isAuthenticated and username from state
//       }
//     } catch (error) {
//       console.error("Error while fetching user:", error);
//     }
//   };

//   const handleRegisterSuccess = () => {
//     setOpenDialog(true);
//     setTab("login");
//     setOpenRegisterModal(false);
//   };

//   const handleMenuClick = () => {
//     if (tab === "register") {
//       setOpenRegisterModal(true);
//     } else {
//       setOpenMobileForm(true);
//     }
//   };

//   useEffect(() => {
//     if (isAuthenticated) {
//       // Navigate with username in state
//       navigate("/UserDashboard", { state: { username } });
//     } else {
//       dispatch(logout());
//     }
//   }, [dispatch, isAuthenticated, navigate, username]);

//   return (
//     <div className="container-fluid">
//       {/* Mobile Menu Button */}
//       {isMobile && (
//         <IconButton
//           onClick={handleMenuClick}
//           sx={{
//             position: "fixed",
//             right: 16,
//             top: 16,
//             zIndex: 1200,
//             backgroundColor: "white",
//             boxShadow: 2,
//           }}
//         >
//           <CropFreeOutlinedIcon />
//         </IconButton>
//       )}

//       <div className="row align-items-center gap-4">
//         <div className="col-lg-8 leftcard">
//           <div className="row align-items-center">
//             <div className="col-md-6">
//               <h1 className="fw-bold p-5">
//                 Find <span className="text-primary">medical</span> jobs that
//                 match your <span className="text-primary">experience</span>
//               </h1>
//             </div>
//             <div className="col-md-6">
//               <img src={chat} alt="Chat" className="img-fluid image-3d-hover" />
//             </div>
//             <div className="col-md-6">
//               <img src={image} alt="3D Character" className="img-fluid image-3d-hover" />
//             </div>
//             <div className="col-md-6 mb-4">
//               <p className="fw-semibold track" style={{ fontSize: "24px", textAlign: "left" }}>
//                 Download our locum guide to fast track your locum work today!
//               </p>
//               <CustomButton
//                 className="mb-3"
//                 sx={{
//                   backgroundColor: "warning.main",
//                   px: 4,
//                   py: 1,
//                   width: "100%",
//                   borderRadius: "50px",
//                   fontSize: "18px",
//                 }}
//               >
//                 DOWNLOAD FREE GUIDE
//               </CustomButton>
//             </div>
//           </div>

//           {!displayJobs ? (
//             <div className="text-center mt-3 jobArea" style={{ backgroundColor: "#e8e7e5" }}>
//               <h2 className="text-muted p-1">
//                 Discover the latest doctor jobs tailored to your career goals.
//               </h2>
//               <CustomButton
//                 variant="outlined"
//                 color="warning"
//                 className="mb-3 mt-4"
//                 onClick={viewAllJobs}
//                 sx={{
//                   px: 4,
//                   py: 1,
//                   borderRadius: "50px",
//                   fontWeight: 700,
//                   fontSize: "14px",
//                 }}
//               >
//                 VIEW ALL JOBS
//               </CustomButton>
//             </div>
//           ) : (
//             <JobCarousel />
//           )}
//         </div>

//         {/* Desktop Form Card */}
//         {!isMobile && (
//           <div className="col-lg-4" id="formCard">
//             <Box>
//               <Box p={2}>
//                 <Tabs
//                   value={tab}
//                   onChange={handleTabChange}
//                   TabIndicatorProps={{ style: { display: "none" } }}
//                   sx={{ minHeight: "unset" }}
//                 >
//                   <Tab
//                     label="Login"
//                     value="login"
//                     sx={{
//                       textTransform: "none",
//                       fontWeight: "bold",
//                       backgroundColor: tab === "login" ? "#fff" : "transparent",
//                       borderRadius: "8px",
//                       px: 3,
//                       py: 1,
//                       minHeight: "unset",
//                       color: "#000",
//                       width: "50%",
//                     }}
//                   />
//                   <Tab
//                     label="Register"
//                     value="register"
//                     sx={{
//                       textTransform: "none",
//                       fontWeight: "bold",
//                       backgroundColor: tab === "register" ? "#fff" : "transparent",
//                       borderRadius: "8px",
//                       px: 3,
//                       py: 1,
//                       minHeight: "unset",
//                       color: "#000",
//                       width: "50%",
//                     }}
//                   />
//                 </Tabs>

//                 <Box px={3} mt={2} display="flex" justifyContent="flex-end">
//                   <p
//                     style={{
//                       cursor: "pointer",
//                       color: "#1976d2",
//                       textDecoration: "underline",
//                       fontWeight: "bold",
//                       margin: 0,
//                     }}
//                     onClick={() => setShowProfileInput(!showProfileInput)}
//                   >
//                     Check Status
//                   </p>
//                 </Box>

//                 {showProfileInput && (
//                   <Box mt={2} px={3} display="flex" gap={1}>
//                     <TextField
//                       fullWidth
//                       variant="outlined"
//                       placeholder="Enter Voucher ID"
//                       value={profileCheckValue}
//                       onChange={(e) => setProfileCheckValue(e.target.value)}
//                     />
//                     <CustomButton onClick={handleProfileCheck}>Check</CustomButton>
//                   </Box>
//                 )}
//               </Box>

//               <Box>
//                 <FormCard tab={tab} setTab={setTab} onRegisterSuccess={handleRegisterSuccess} />
//               </Box>
//             </Box>
//           </div>
//         )}

//         {/* Mobile Drawer for Form Card (Login) */}
//         {tab === "login" && (
//           <Drawer
//             anchor="right"
//             open={openMobileForm}
//             onClose={() => setOpenMobileForm(false)}
//             PaperProps={{
//               sx: {
//                 width: "100%",
//                 maxWidth: "400px",
//                 backgroundColor: "background.paper",
//                 p: 2,
//               },
//             }}
//           >
//             <Box display="flex" justifyContent="flex-end">
//               <IconButton onClick={() => setOpenMobileForm(false)}>
//                 <CloseIcon />
//               </IconButton>
//             </Box>
            
//             <Box p={2}>
//               <Tabs
//                 value={tab}
//                 onChange={handleTabChange}
//                 TabIndicatorProps={{ style: { display: "none" } }}
//                 sx={{ minHeight: "unset" }}
//               >
//                 <Tab
//                   label="Login"
//                   value="login"
//                   sx={{
//                     textTransform: "none",
//                     fontWeight: "bold",
//                     backgroundColor: tab === "login" ? "#fff" : "transparent",
//                     borderRadius: "8px",
//                     px: 3,
//                     py: 1,
//                     minHeight: "unset",
//                     color: "#000",
//                     width: "50%",
//                   }}
//                 />
//                 <Tab
//                   label="Register"
//                   value="register"
//                   onClick={() => {
//                     setOpenMobileForm(false);
//                     setOpenRegisterModal(true);
//                   }}
//                   sx={{
//                     textTransform: "none",
//                     fontWeight: "bold",
//                     backgroundColor: tab === "register" ? "#fff" : "transparent",
//                     borderRadius: "8px",
//                     px: 3,
//                     py: 1,
//                     minHeight: "unset",
//                     color: "#000",
//                     width: "50%",
//                   }}
//                 />
//               </Tabs>

//               <Box px={3} mt={2} display="flex" justifyContent="flex-end">
//                 <p
//                   style={{
//                     cursor: "pointer",
//                     color: "#1976d2",
//                     textDecoration: "underline",
//                     fontWeight: "bold",
//                     margin: 0,
//                   }}
//                   onClick={() => setShowProfileInput(!showProfileInput)}
//                 >
//                   Check Status
//                 </p>
//               </Box>

//               {showProfileInput && (
//                 <Box mt={2} px={3} display="flex" gap={1}>
//                   <TextField
//                     fullWidth
//                     variant="outlined"
//                     placeholder="Enter Voucher ID"
//                     value={profileCheckValue}
//                     onChange={(e) => setProfileCheckValue(e.target.value)}
//                   />
//                   <CustomButton onClick={handleProfileCheck}>Go</CustomButton>
//                 </Box>
//               )}
//             </Box>

//             <Box px={2}>
//               <FormCard tab={tab} setTab={setTab} onRegisterSuccess={handleRegisterSuccess} />
//             </Box>
//           </Drawer>
//         )}

//         {/* Register Modal */}
//         <Modal
//           open={openRegisterModal}
//           onClose={() => setOpenRegisterModal(false)}
//           aria-labelledby="register-modal-title"
//           sx={{
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center",
//             backdropFilter: "blur(3px)",
//             outline: "none",
//           }}
//         >
//           <Box
//             sx={{
//               width: "90vw",
//               maxWidth: "850px",
//               bgcolor: "background.paper",
//               boxShadow: 24,
//               p: 4,
//               borderRadius: 2,
//               outline: "none",
//               overflowY: "auto",
//               maxHeight: "110vh",
//             }}
//           >
//             {/* Modal Header */}
//             <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
//               <DialogTitle id="register-modal-title" sx={{ p: 0, flex: 1 }}>
//                 Register
//               </DialogTitle>

//               <Box display="flex" alignItems="center" gap={2}>
//                 <p
//                   onClick={() => setShowProfileInput((prev) => !prev)}
//                   style={{
//                     cursor: "pointer",
//                     color: "#1976d2",
//                     textDecoration: "underline",
//                     fontWeight: "bold",
//                     margin: 0,
//                     fontSize: "14px",
//                   }}
//                 >
//                   Check Status
//                 </p>
//                 <IconButton onClick={() => setOpenRegisterModal(false)}>
//                   <CloseIcon />
//                 </IconButton>
//               </Box>
//             </Box>

//             {/* Voucher ID Input */}
//             {showProfileInput && (
//               <Box mt={2} display="flex" gap={1}>
//                 <TextField
//                   fullWidth
//                   variant="outlined"
//                   placeholder="Enter Voucher ID"
//                   value={profileCheckValue}
//                   onChange={(e) => setProfileCheckValue(e.target.value)}
//                 />
//                 <CustomButton
//                   onClick={() => {
//                     handleProfileCheck();
//                     setDisableForm(true);
//                   }}
//                 >
//                   Check
//                 </CustomButton>
//               </Box>
//             )}

//             {/* Registration Form */}
//             <FormCard
//               tab="register"
//               setTab={setTab}
//               onRegisterSuccess={handleRegisterSuccess}
//               isModal={true}
//               disabled={disableForm}
//             />
//           </Box>
//         </Modal>
//       </div>

//       {/* Registration Success Dialog */}
//       <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
//         <DialogTitle>Registration Successful</DialogTitle>
//         <DialogContent>
//           Your documents will be verified within <strong>48 hours</strong>. You can login once your account is approved.
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={() => setOpenDialog(false)} color="primary">
//             OK
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </div>
//   );
// }