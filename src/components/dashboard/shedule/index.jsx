// import React, { useState } from "react";
// import Calendar from "react-calendar";
// import "react-calendar/dist/Calendar.css";
// import "./style.css";
// import dayjs from "dayjs";
// import { Typography, Button, Box, Grid, Card, CardContent } from "@mui/material";

// const AvailabilityCalendar1 = () => {
//   const [date, setDate] = useState(dayjs().toDate());

//   const shiftStatus = {
//     "2025-05-04": "confirmed",
//     "2025-05-06": "pending",
//     "2025-05-10": "available",
//     "2025-05-15": "unavailable",
//     "2025-05-18": "confirmed",
//     "2025-05-21": "pending",
//     "2025-05-24": "available",
//     "2025-05-30": "unavailable",
//   };

//   const tileContent = ({ date, view }) => {
//     if (view === "month") {
//       const key = dayjs(date).format("YYYY-MM-DD");
//       const status = shiftStatus[key];

//       if (status) {
//         return <div className={`status-circle ${status}`}></div>;
//       }
//     }
//     return null;
//   };

//   return (
//       <Card sx={{ height: '100%', minHeight: '350px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
//     <Box p={3}>
//       <Typography variant="h5" mb={2} sx={{ fontWeight: 'bold' }}>My Schedule</Typography>
//       <Grid container spacing={3}>
//         <Grid item xs={12} md={8}>
//           <Card className="availability-calendar-card">
//             <CardContent>
//               <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>Availability Calendar</Typography>
//               <Calendar
//                 onChange={(newDate) => setDate(dayjs(newDate).toDate())}
//                 value={date}
//                 tileContent={tileContent}
//                 prev2Label={null}
//                 next2Label={null}
//                 className="react-calendar"
//               />
//               <Box mt={3} display="flex" flexWrap="wrap" gap={3}>
//                 <span className="legend">
//                   Confirmed Shift
//                 </span>
//                 <span className="legend">
//                  Pending Shift
//                 </span>
//                 <span className="legend">
//                   Available
//                 </span>
//                 <span className="legend">
//                   Unavailable
//                 </span>
//               </Box>
//             </CardContent>
//           </Card>
//         </Grid>

//         <Grid item xs={12} md={4} sx={{ display: 'flex', flexDirection: 'column', height: '350px', width:"300px" }}>
//   <Card sx={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
//             <CardContent>
//               <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>Upcoming Shifts</Typography><br></br>
//               {/* <Card sx={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}> */}
//   <CardContent>
//     <Box
//       sx={{
        
//         alignItems: 'center',
//         justifyContent: 'center',
//         textAlign: 'center',
//       }}
//     >
//       <Typography variant="body2" color="textSecondary" gutterBottom>
//         No upcoming shifts scheduled.
//       </Typography>
//       <Button variant="contained" color="secondary" sx={{ mt: 2 }}>
//         Find Shifts
//       </Button>
//     </Box>
//   </CardContent>
// {/* </Card> */}
//             </CardContent>
//           </Card>
//         </Grid>
//       </Grid>
//     </Box>
//    </Card>
//   );
// };

// export default AvailabilityCalendar1;

import React, { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "./style.css";
import dayjs from "dayjs";
import CloseIcon from '@mui/icons-material/Close';
import IconButton from '@mui/material/IconButton';
import {
  Typography,
  Button,
  Box,
  Grid,
  Card,
  CardContent,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  ToggleButton,
  ToggleButtonGroup,
} from "@mui/material";

const AvailabilityCalendar1 = () => {
  const [date, setDate] = useState(dayjs().toDate());
  const [open, setOpen] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState(null);

  const shiftStatus = {
    "2025-05-04": "confirmed",
    "2025-05-06": "pending",
    "2025-05-10": "available",
    "2025-05-15": "unavailable",
    "2025-05-18": "confirmed",
    "2025-05-21": "pending",
    "2025-05-24": "available",
    "2025-05-30": "unavailable",
  };

  const tileContent = ({ date, view }) => {
    if (view === "month") {
      const key = dayjs(date).format("YYYY-MM-DD");
      const status = shiftStatus[key];
      if (status) {
        return <div className={`status-circle ${status}`}></div>;
      }
    }
    return null;
  };

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setSelectedStatus(null);
    setOpen(false);
  };
  const handleSave = () => {
    alert(`Saved status: ${selectedStatus || "none"}`);
    handleClose();
  };

  return (
    <>
      <Card sx={{ height: '100%', minHeight: '350px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Box p={3}>
          <Typography variant="h5" mb={2} sx={{ fontWeight: 'bold' }}>My Schedule</Typography>
          <Grid container spacing={3}>
            <Grid item xs={12} md={8}>
              <Card className="availability-calendar-card">
                <CardContent>
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>Availability Calendar</Typography>
                  <Calendar
                    onChange={(newDate) => setDate(dayjs(newDate).toDate())}
                    value={date}
                    tileContent={tileContent}
                    prev2Label={null}
                    next2Label={null}
                    className="react-calendar"
                  />
                  <Box mt={3} display="flex" flexWrap="wrap" gap={3}>
                    <span className="legend">Confirmed Shift</span>
                    <span className="legend">Pending Shift</span>
                    <span className="legend">Available</span>
                    <span className="legend">Unavailable</span>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={4} sx={{ display: 'flex', flexDirection: 'column', height: '350px', width: "300px" }}>
              <Card sx={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>Upcoming Shifts</Typography>
                  <CardContent>
                    <Box sx={{ alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
                      <Typography variant="body2" color="textSecondary" gutterBottom>
                        No upcoming shifts scheduled.
                      </Typography>
                      <Button variant="contained" color="secondary" sx={{ mt: 2 }} onClick={handleOpen}>
                        Find Shifts
                      </Button>
                    </Box>
                  </CardContent>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Box>
      </Card>

      {/* Dialog for shift status selection */}
  <Dialog open={open} onClose={handleClose} fullWidth maxWidth="xs">
  <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
    Update Availability
    <IconButton onClick={handleClose} size="small">
      <CloseIcon />
    </IconButton>
  </DialogTitle>
  <DialogContent>
    <p>Set Your Availability For March 15, 2025</p>
    <Box display="flex" justifyContent="center" mt={2}>
      <ToggleButtonGroup
        value={selectedStatus}
        exclusive
        onChange={(e, newVal) => setSelectedStatus(newVal)}
        aria-label="availability"
      >
        <ToggleButton value="available">Available</ToggleButton>
        <ToggleButton value="unavailable">Unavailable</ToggleButton>
      </ToggleButtonGroup>
    </Box>
  </DialogContent>
  <DialogActions>
    <Button onClick={handleClose} color="secondary" variant="outlined">
      Cancel
    </Button>
    <Button onClick={handleSave} color="primary" variant="contained">
      Save Availability
    </Button>
  </DialogActions>
</Dialog>

    </>
  );
};

export default AvailabilityCalendar1;
