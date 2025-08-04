import { useState } from "react";
import { useDispatch } from "react-redux";
import {
  Tabs,
  Tab,
  Box,
  Avatar,
  Typography,
  Stack,
  Popover,
  Divider,
  List,
  IconButton,
} from "@mui/material";
import CommonListItemButton from "../atoms/customListItemButton";
import Dashboard from "../../pages/dashboard";
import AvailabilityCalendar1 from "../dashboard/shedule";
import UserProfile from "../customTabs/profile";
import TabNavigateContext from "../atoms/tabNavigateContext";
import ApplicationMaster from "../../pages/applicationMaster";

import { setUserTab } from "../../redux/userSlices";

function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box>{children}</Box>}
    </div>
  );
}

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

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

export default function BasicTabs(props) {
  const dispatch = useDispatch();
  const { userData, handleLogout, userURL, selectedTab } = props;
  const [value, setValue] = useState(selectedTab);
  const [anchorEl, setAnchorEl] = useState(null);

  const handleChange = (event, newValue) => {
    dispatch(setUserTab(newValue));
    setValue(newValue);
  };

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? "simple-popover" : undefined;

  return (
    <Box sx={{ width: "100%" }}>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: 1,
          borderColor: "divider",
          px: 2,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", cursor: "pointer" }}>
          <Typography
            variant="h6"
            sx={{ color: "#0097a7", fontWeight: "bold", mr: 1 }}
          >
            Stemz
          </Typography>
          <Typography
            variant="h6"
            sx={{ color: "#0d47a1", fontWeight: "bold" }}
          >
            MedLink
          </Typography>
        </Box>

        {!userData.idvarchar1 && (
          <Tabs value={value} onChange={handleChange}>
            {userURL.map((url, index) => (
              <Tab key={index} label={url.screenname} {...a11yProps(index)} />
            ))}
          </Tabs>
        )}

        <Stack direction="row" spacing={1} alignItems="center">
          <Typography variant="subtitle1">{userData.username}</Typography>
          <IconButton color="inherit" onClick={handleClick}>
            <Avatar sx={{ bgcolor: "#f44336" }}>
              {userData.username?.charAt(0).toUpperCase()}
            </Avatar>
          </IconButton>
        </Stack>

        <Popover
          id={id}
          open={open}
          anchorEl={anchorEl}
          onClose={handleClose}
          anchorOrigin={{
            vertical: "bottom",
            horizontal: "right",
          }}
          transformOrigin={{
            vertical: "top",
            horizontal: "right",
          }}
        >
          <Box
            sx={{
              m: 1,
              p: 1,
              minWidth: 300,
              backgroundColor: "#f0f0f0",
              borderRadius: "8px",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <Avatar sx={{ bgcolor: "#1976d2", mr: 1 }}>
                {userData.username?.charAt(0).toUpperCase()}
              </Avatar>
              <Box>
                <Typography variant="subtitle1" fontWeight="bold">
                  {userData.username}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ color: "gray", fontSize: "small" }}
                >
                  {getUserRole(userData.usertype)}
                </Typography>
                {console.log("data--->", userData)}
              </Box>
            </Box>
            <Divider sx={{ mt: 1 }} />
            <List component="nav">
              <CommonListItemButton to="/profile" primaryText="Profile" />
              <CommonListItemButton
                onClick={handleLogout}
                primaryText="Logout"
              />
            </List>
          </Box>
        </Popover>
      </Box>

      <TabNavigateContext.Provider value={{ handleChange }}>
        {/* <CustomTabPanel value={value} index={4}>
          <Dashboard />
        </CustomTabPanel>
<CustomTabPanel value={value} index={0}>
          <UserProfile />
        </CustomTabPanel> */}
        {console.log(userData)
        }
        <CustomTabPanel value={value} index={0}>
          {(userData?.status === 1) ? <Dashboard /> : <UserProfile />}
        </CustomTabPanel>
        {/* <CustomTabPanel value={value} index={1}>
          Shifts
        </CustomTabPanel>
        <CustomTabPanel value={value} index={2}>
          <ApplicationMaster />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={3}>
          Schedules
        </CustomTabPanel> */}
        {userData?.status === 1 && (
          <>
            <CustomTabPanel value={value} index={1}>
              Shifts
            </CustomTabPanel>
            <CustomTabPanel value={value} index={2}>
              <ApplicationMaster />
            </CustomTabPanel>
            <CustomTabPanel value={value} index={3}>
              <AvailabilityCalendar1 />
            </CustomTabPanel>
          </>
        )}
      </TabNavigateContext.Provider>
    </Box>
  );
}

// import { useState, useEffect } from "react";
// import { useDispatch } from "react-redux";
// import {
//   Tabs,
//   Tab,
//   Box,
//   Avatar,
//   Typography,
//   Stack,
//   Popover,
//   Divider,
//   List,
//   IconButton,
//   useMediaQuery,
//   Drawer,
//   ListItem,
//   ListItemIcon,
//   ListItemText,
//   Collapse,
//   CircularProgress,
//   Alert,
// } from "@mui/material";
// import { FaBars } from "react-icons/fa";
// import { useNavigate, useLocation } from "react-router-dom";
// import apiClient from "../../api/apiClient";
// import CommonListItemButton from "../atoms/customListItemButton";
// import Dashboard from "../../pages/dashboard";
// import AvailabilityCalendar1 from "../dashboard/shedule";
// import UserProfile from "../customTabs/profile";
// import TabNavigateContext from "../atoms/tabNavigateContext";
// import ApplicationMaster from "../../pages/applicationMaster";

// import { setUserTab } from "../../redux/userSlices";

// function CustomTabPanel(props) {
//   const { children, value, index, ...other } = props;
//   return (
//     <div
//       role="tabpanel"
//       hidden={value !== index}
//       style={{
//         width: '100%',
//         height: '100%',
//         overflow: 'auto'
//       }}
//       {...other}
//     >
//       {value === index && (
//         <Box sx={{ p: 3, width: '100%', height: '100%' }}>
//           {children}
//         </Box>
//       )}
//     </div>
//   );
// }

// function a11yProps(index) {
//   return {
//     id: `simple-tab-${index}`,
//     "aria-controls": `simple-tabpanel-${index}`,
//   };
// }

// export default function NavigationComponent(props) {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const location = useLocation();
//   const { userData, handleLogout, selectedTab } = props;
  
//   // State management
//   const [value, setValue] = useState(selectedTab || 0);
//   const [anchorEl, setAnchorEl] = useState(null);
//   const [menus, setMenus] = useState([]);
//   const [submenusMap, setSubmenusMap] = useState({});
//   const [navbarStyles, setNavbarStyles] = useState({});
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [expandedMenu, setExpandedMenu] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [activePath, setActivePath] = useState("/");
  
//   const isMobile = useMediaQuery("(max-width:767px)");
//   const isVertical = ["vertical_left", "vertical_right"].includes(navbarStyles.align);
//   const isHorizontal = ["horizontal_top", "horizontal_bottom"].includes(navbarStyles.align);

//   // Get position styles based on navbar alignment
//   const getPositionStyles = () => {
//     switch(navbarStyles.align) {
//       case 'vertical_left':
//         return { 
//           position: 'fixed',
//           left: 0,
//           top: 0,
//           height: '100vh',
//           borderRight: '1px solid #ddd'
//         };
//       case 'vertical_right':
//         return { 
//           position: 'fixed',
//           right: 0,
//           top: 0,
//           height: '100vh',
//           borderLeft: '1px solid #ddd'
//         };
//       case 'horizontal_top':
//         return {
//           position: 'fixed',
//           top: 0,
//           left: 0,
//           right: 0,
//           width: '100%',
//           borderBottom: '1px solid #ddd'
//         };
//       case 'horizontal_bottom':
//         return {
//           position: 'fixed',
//           bottom: 0,
//           left: 0,
//           right: 0,
//           width: '100%',
//           borderTop: '1px solid #ddd'
//         };
//       default:
//         return {};
//     }
//   };

//   // Calculate navigation dimensions
//   const getNavWidth = () => {
//     if (!isVertical) return '100%';
//     if (navbarStyles.displayType === 'image') return navbarStyles.height;
//     if (navbarStyles.displayType === 'text') return navbarStyles.height;
//     return '220px';
//   };

//   const getNavHeight = () => {
//     if (isVertical) return '100vh';
//     if (navbarStyles.displayType === 'image') return navbarStyles.height;
//     if (navbarStyles.displayType === 'text') return navbarStyles.height;
//     return '64px';
//   };

//   // Fetch navbar styles from API
//   useEffect(() => {
//     const fetchNavbarStyles = async () => {
//       try {
//         const response = await apiClient.get("/masters/accounts/navbar", {
//           params: { id: userData?.id }
//         });

//         const navbarData = response.data?.data?.find(
//           item => item.application_name === userData?.app_name &&
//                  item.menu_userType === userData?.usertype
//         );

//         if (navbarData) {
//           setNavbarStyles({
//             backgroundColor: navbarData.menu_bgcolor,
//             fontSize: navbarData.menu_fontsize,
//             height: navbarData.menu_height,
//             highlightColor: navbarData.menu_highlight_color,
//             align: navbarData.menu_type?.toLowerCase().replace("-", "_") || "horizontal_top",
//             fontColor: navbarData.menu_font_color || "#000",
//             displayType: navbarData.Display_Type?.toLowerCase() || "both",
//           });
//         }
//       } catch (err) {
//         console.error("Failed to fetch navbar styles:", err);
//         setError("Failed to load navigation styles");
//       }
//     };

//     if (userData) fetchNavbarStyles();
//   }, [userData]);

//   // Fetch menu data
//   useEffect(() => {
//     const fetchMenus = async () => {
//       try {
//         const response = await apiClient.get("/masters/accounts/menumaster");
//         setMenus(response.data?.data || []);
//         setLoading(false);
//       } catch (err) {
//         console.error("Failed to fetch menus:", err);
//         setError("Failed to load menu data");
//         setLoading(false);
//       }
//     };

//     fetchMenus();
//   }, []);

//   // Track active path
//   useEffect(() => {
//     setActivePath(location.pathname);
//   }, [location]);

//   // Fetch submenus when expanded
//   const fetchSubmenus = async (menuId) => {
//     if (submenusMap[menuId]) return;
//     try {
//       const response = await apiClient.get(`/masters/accounts/submenumaster/${menuId}/`);
//       setSubmenusMap(prev => ({ ...prev, [menuId]: response.data?.data || [] }));
//     } catch (err) {
//       console.error("Failed to fetch submenus:", err);
//       setError("Failed to load submenu data");
//     }
//   };

//   // Handle menu clicks
//   const handleMenuClick = (menu) => {
//     if (menu.menu_link) {
//       navigate(menu.menu_link);
//       setMobileOpen(false);
//     } else {
//       setExpandedMenu(expandedMenu === menu.id ? null : menu.id);
//       fetchSubmenus(menu.id);
//     }
//   };

//   // Handle submenu clicks
//   const handleSubmenuClick = (sub) => {
//     if (sub.menu_link) {
//       navigate(sub.menu_link);
//       setMobileOpen(false);
//     }
//   };

//   // Tab change handler
//   const handleChange = (event, newValue) => {
//     setValue(newValue);
//   };

//   // User popover handlers
//   const handleClick = (event) => {
//     setAnchorEl(event.currentTarget);
//   };

//   const handleClose = () => {
//     setAnchorEl(null);
//   };

//   // Mobile drawer toggle
//   const handleDrawerToggle = () => {
//     setMobileOpen(!mobileOpen);
//   };

//   // Render menu labels based on display type
//   const renderMenuLabel = (menu) => {
//     const showIcon = navbarStyles.displayType === "both" || navbarStyles.displayType === "image";
//     const showText = navbarStyles.displayType === "both" || navbarStyles.displayType === "text";
    
//     return (
//       <Box sx={{ 
//         display: 'flex', 
//         flexDirection: 'column', 
//         alignItems: 'center',
//         justifyContent: 'center',
//         width: '100%'
//       }}>
//         {showIcon && (
//           <i 
//             className={`bi ${menu.icon || "bi-list"}`} 
//             style={{ 
//               fontSize: "18px",
//               marginBottom: showText ? '4px' : 0 
//             }} 
//           />
//         )}
//         {showText && (
//           <Typography 
//             variant="caption" 
//             sx={{
//               fontSize: navbarStyles.fontSize || '0.75rem',
//               textAlign: 'center',
//               lineHeight: 1.2,
//               display: 'block',
//               width: '100%',
//               overflow: 'hidden',
//               textOverflow: 'ellipsis'
//             }}
//           >
//             {menu.menu_name}
//           </Typography>
//         )}
//       </Box>
//     );
//   };

//   // Render submenu labels
//   const renderSubMenuLabel = (sub) => {
//     const showIcon = navbarStyles.displayType === "both" || navbarStyles.displayType === "image";
//     const showText = navbarStyles.displayType === "both" || navbarStyles.displayType === "text";
    
//     return (
//       <Box sx={{ 
//         display: 'flex', 
//         flexDirection: 'column', 
//         alignItems: 'center',
//         justifyContent: 'center',
//         width: '100%'
//       }}>
//         {showIcon && (
//           <i 
//             className={`bi ${sub.icon || "bi-dot"}`} 
//             style={{ 
//               fontSize: "16px",
//               marginBottom: showText ? '4px' : 0 
//             }} 
//           />
//         )}
//         {showText && (
//           <Typography 
//             variant="caption" 
//             sx={{
//               fontSize: navbarStyles.fontSize || '0.75rem',
//               textAlign: 'center',
//               lineHeight: 1.2,
//               display: 'block',
//               width: '100%',
//               overflow: 'hidden',
//               textOverflow: 'ellipsis'
//             }}
//           >
//             {sub.sub_menu_name}
//           </Typography>
//         )}
//       </Box>
//     );
//   };

//   // Drawer content for mobile
//   const mobileDrawer = (
//     <Box
//       sx={{
//         width: 250,
//         minHeight: '100vh',
//         bgcolor: navbarStyles.backgroundColor,
//         p: 2,
//         overflowY: 'auto'
//       }}
//     >
//       <List>
//         {menus.map((menu) => (
//           <div key={menu.id}>
//             <ListItem
//               button
//               onClick={() => handleMenuClick(menu)}
//               sx={{
//                 color: navbarStyles.fontColor,
//                 backgroundColor: activePath === menu.menu_link ? navbarStyles.highlightColor : 'inherit',
//                 "&:hover": {
//                   backgroundColor: navbarStyles.highlightColor || "action.hover",
//                 },
//                 flexDirection: 'column',
//                 alignItems: 'flex-start'
//               }}
//             >
//               {renderMenuLabel(menu)}
//             </ListItem>
            
//             <Collapse in={expandedMenu === menu.id} timeout="auto" unmountOnExit>
//               <List component="div" disablePadding>
//                 {submenusMap[menu.id]?.map((sub) => (
//                   <ListItem
//                     key={sub.id}
//                     button
//                     onClick={() => handleSubmenuClick(sub)}
//                     sx={{
//                       pl: 4,
//                       color: navbarStyles.fontColor,
//                       backgroundColor: activePath === sub.menu_link ? navbarStyles.highlightColor : 'inherit',
//                       "&:hover": {
//                         backgroundColor: navbarStyles.highlightColor || "action.hover",
//                       },
//                       flexDirection: 'column',
//                       alignItems: 'flex-start'
//                     }}
//                   >
//                     {renderSubMenuLabel(sub)}
//                   </ListItem>
//                 ))}
//               </List>
//             </Collapse>
//           </div>
//         ))}
//       </List>
//     </Box>
//   );

//   // Desktop tab content
//   const desktopTabs = (
//     <Tabs 
//       value={value} 
//       onChange={handleChange}
//       variant="scrollable"
//       scrollButtons="auto"
//       sx={{
//         '& .MuiTabs-scroller': {
//           overflow: 'auto !important'
//         },
//         '& .MuiTabs-flexContainer': {
//           justifyContent: navbarStyles.align === 'horizontal_top' ? 'flex-start' : 'center',
//           padding: isHorizontal ? '8px 16px' : 0,
//         }
//       }}
//     >
//       {menus.map((menu, index) => (
//         <Tab
//           key={menu.id}
//           icon={renderMenuLabel(menu)}
//           {...a11yProps(index)}
//           sx={{ 
//             color: navbarStyles.fontColor,
//             minHeight: getNavHeight(),
//             '&.Mui-selected': {
//               color: navbarStyles.highlightColor || 'primary.main',
//             }
//           }}
//         />
//       ))}
//     </Tabs>
//   );

//   // Main render
//   return (
//     <Box sx={{ 
//       display: "flex", 
//       width: "100vw",
//       height: "100vh",
//       overflow: "hidden",
//       flexDirection: isVertical ? "row" : "column"
//     }}>
//       {/* Mobile App Bar */}
//       {isMobile && (
//         <Box
//           sx={{
//             width: '100%',
//             bgcolor: navbarStyles.backgroundColor,
//             position: 'fixed',
//             top: 0,
//             left: 0,
//             zIndex: 1100,
//             display: 'flex',
//             justifyContent: 'space-between',
//             alignItems: 'center',
//             p: 1,
//             boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
//           }}
//         >
//           <IconButton 
//             color="inherit" 
//             onClick={handleDrawerToggle}
//             sx={{ color: navbarStyles.fontColor }}
//           >
//             <FaBars />
//           </IconButton>
          
//           <Typography 
//             variant="h6" 
//             sx={{ 
//               color: navbarStyles.fontColor,
//               flexGrow: 1,
//               textAlign: 'center'
//             }}
//           >
//             {menus[value]?.menu_name || 'Menu'}
//           </Typography>
          
//           <IconButton 
//             color="inherit" 
//             onClick={handleClick}
//             sx={{ color: navbarStyles.fontColor }}
//           >
//             <Avatar sx={{ 
//               bgcolor: "#f44336",
//               width: 32,
//               height: 32
//             }}>
//               {userData.username?.charAt(0).toUpperCase()}
//             </Avatar>
//           </IconButton>
//         </Box>
//       )}

//       {/* Vertical Navigation (Left/Right) - Desktop */}
//       {isVertical && !isMobile && (
//         <Box
//           sx={{
//             width: getNavWidth(),
//             minHeight: getNavHeight(),
//             bgcolor: navbarStyles.backgroundColor,
//             ...getPositionStyles(),
//             zIndex: 999,
//             boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
//           }}
//         >
//           <List>
//             {menus.map((menu) => (
//               <div key={menu.id}>
//                 <ListItem
//                   button
//                   onClick={() => handleMenuClick(menu)}
//                   sx={{
//                     color: navbarStyles.fontColor,
//                     backgroundColor: activePath === menu.menu_link ? navbarStyles.highlightColor : 'inherit',
//                     "&:hover": {
//                       backgroundColor: navbarStyles.highlightColor || "action.hover",
//                     },
//                     flexDirection: 'column',
//                     alignItems: 'center',
//                     justifyContent: 'center',
//                     py: 2
//                   }}
//                 >
//                   {renderMenuLabel(menu)}
//                 </ListItem>
                
//                 <Collapse in={expandedMenu === menu.id} timeout="auto" unmountOnExit>
//                   <List component="div" disablePadding>
//                     {submenusMap[menu.id]?.map((sub) => (
//                       <ListItem
//                         key={sub.id}
//                         button
//                         onClick={() => handleSubmenuClick(sub)}
//                         sx={{
//                           pl: 4,
//                           color: navbarStyles.fontColor,
//                           backgroundColor: activePath === sub.menu_link ? navbarStyles.highlightColor : 'inherit',
//                           "&:hover": {
//                             backgroundColor: navbarStyles.highlightColor || "action.hover",
//                           },
//                           flexDirection: 'column',
//                           alignItems: 'center',
//                           justifyContent: 'center',
//                           py: 1
//                         }}
//                       >
//                         {renderSubMenuLabel(sub)}
//                       </ListItem>
//                     ))}
//                   </List>
//                 </Collapse>
//               </div>
//             ))}
//           </List>
          
//           <Box sx={{ 
//             position: 'absolute',
//             bottom: 16,
//             left: 0,
//             right: 0,
//             display: 'flex',
//             justifyContent: 'center'
//           }}>
//             <IconButton color="inherit" onClick={handleClick}>
//               <Avatar sx={{ bgcolor: "#f44336" }}>
//                 {userData.username?.charAt(0).toUpperCase()}
//               </Avatar>
//             </IconButton>
//           </Box>
//         </Box>
//       )}

//       {/* Horizontal Navigation (Top/Bottom) - Desktop */}
//       {isHorizontal && !isMobile && (
//         <Box
//           sx={{
//             width: getNavWidth(),
//             bgcolor: navbarStyles.backgroundColor,
//             ...getPositionStyles(),
//             zIndex: 999,
//             boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
//           }}
//         >
//           {desktopTabs}
          
//           <Box sx={{ 
//             position: 'absolute',
//             right: 16,
//             top: '50%',
//             transform: 'translateY(-50%)'
//           }}>
//             <IconButton color="inherit" onClick={handleClick}>
//               <Avatar sx={{ bgcolor: "#f44336" }}>
//                 {userData.username?.charAt(0).toUpperCase()}
//               </Avatar>
//             </IconButton>
//           </Box>
//         </Box>
//       )}

//       {/* Main Content Area */}
//       <Box
//         sx={{
//           flex: 1,
//           width: "100%",
//           ml: isVertical && !isMobile ? `${getNavWidth()}` : 0,
//           pt: isMobile ? '56px' : (isHorizontal && navbarStyles.align === 'horizontal_top' ? `${getNavHeight()}` : 0),
//           pb: isHorizontal && navbarStyles.align === 'horizontal_bottom' ? `${getNavHeight()}` : 0,
//           overflow: "auto",
//           position: "relative"
//         }}
//       > 
//         {/* Mobile Drawer */}
//         {isMobile && (
//           <Drawer
//             variant="temporary"
//             open={mobileOpen}
//             onClose={handleDrawerToggle}
//             ModalProps={{ 
//               keepMounted: true,
//               style: { zIndex: 1300 }
//             }}
//             sx={{
//               "& .MuiDrawer-paper": {
//                 width: 250,
//                 boxSizing: 'border-box',
//                 overflowY: 'auto',
//                 top: '56px'
//               }
//             }}
//           >
//             {mobileDrawer}
//           </Drawer>
//         )}

//         <Box
//           sx={{
//             p: 2,
//             width: "100%",
//             boxSizing: "border-box",
//             minHeight: `calc(100vh - ${isMobile ? '56px' : (isHorizontal ? getNavHeight() : '0px')})`
//           }}
//         >
//           <TabNavigateContext.Provider value={{ handleChange }}>
//             <CustomTabPanel value={value} index={0}>
//               {(userData?.status === 1 && userData.idvarchar1 === false) ? <Dashboard /> : <UserProfile />}
//             </CustomTabPanel>
//             {userData?.status === 1 && (
//               <>
//                 <CustomTabPanel value={value} index={1}>
//                   Shifts
//                 </CustomTabPanel>
//                 <CustomTabPanel value={value} index={2}>
//                   <ApplicationMaster />
//                 </CustomTabPanel>
//                 <CustomTabPanel value={value} index={3}>
//                   <AvailabilityCalendar1 />
//                 </CustomTabPanel>
//               </>
//             )}
//           </TabNavigateContext.Provider>
//         </Box>
//       </Box>

//       {/* User Popover */}
//       <Popover
//         open={Boolean(anchorEl)}
//         anchorEl={anchorEl}
//         onClose={handleClose}
//         anchorOrigin={{
//           vertical: "bottom",
//           horizontal: "right",
//         }}
//         transformOrigin={{
//           vertical: "top",
//           horizontal: "right",
//         }}
//       >
//         <Box sx={{ p: 2, width: 200 }}>
//           <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
//             <Avatar sx={{ bgcolor: "#1976d2" }}>
//               {userData.username?.charAt(0).toUpperCase()}
//             </Avatar>
//             <Typography variant="subtitle2">{userData.username}</Typography>
//           </Stack>
//           <Divider />
//           <List component="nav">
//             <CommonListItemButton to="/profile" primaryText="Profile" />
//             <CommonListItemButton
//               onClick={handleLogout}
//               primaryText="Logout"
//             />
//           </List>
//         </Box>
//       </Popover>
//     </Box>
//   );
// }