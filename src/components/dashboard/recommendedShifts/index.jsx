import React, { useRef, useContext } from "react";
import {
  Card,
  CardContent,
  Typography,
  Grid,
  Box,
  IconButton,
} from "@mui/material";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import PersonIcon from "@mui/icons-material/Person";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import TabNavigateContext from "../../atoms/tabNavigateContext";
import CustomButton from "../../atoms/customButton";

const RecommendedShifts = () => {
  const { handleChange } = useContext(TabNavigateContext);
  const scrollRef = useRef(null);

  const shifts = [
    {
      title: "General Practitioner",
      facility: "Chennai QMC",
      date: "Mar 25, 2025",
      time: "7:00 AM - 7:00 PM (12h)",
      role: "GP",
    },
    {
      title: "General Practitioner",
      facility: "Chennai QMC",
      date: "Mar 25, 2025",
      time: "8:00 AM - 5:00 PM (8h)",
      role: "GP",
    },
    {
      title: "General Practitioner",
      facility: "Kochi QMC",
      date: "Jun 12, 2025",
      time: "7:00 AM - 3:00 PM (8h)",
      role: "GP",
    },
    {
      title: "Dermatologist",
      facility: "Mumbai QMC",
      date: "Jul 01, 2025",
      time: "9:00 AM - 6:00 PM (9h)",
      role: "Dermatologist",
    },
    {
      title: "Surgeon",
      facility: "Hyderabad QMC",
      date: "Aug 15, 2025",
      time: "10:00 AM - 7:00 PM (9h)",
      role: "Surgeon",
    },
  ];

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -300 : 300;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <div
      className="card"
      style={{
        borderRadius: "1rem",
        boxShadow: "0 8px 20px rgba(0, 0, 0, 0.1)",
        overflow: "hidden",
        padding: "1rem",
      }}
    >
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Typography>Recommended Shifts</Typography>
        <CustomButton variant="text" onClick={() => handleChange(null, 1)}>
          See all available shifts
        </CustomButton>
      </Box>

      <Box position="relative">
        <IconButton
          onClick={() => scroll("left")}
          sx={{
            position: "absolute",
            left: 0,
            top: "50%",
            transform: "translateY(-50%)",
            zIndex: 1,
            backgroundColor: "#fff",
            boxShadow: 3,
            "&:hover": { backgroundColor: "#f5f5f5" },
          }}
        >
          <ArrowBackIosNewIcon />
        </IconButton>

        <Box
          ref={scrollRef}
          sx={{
            overflowX: "auto",
            whiteSpace: "nowrap",
            px: 5,
            scrollbarWidth: "none",
            "&::-webkit-scrollbar": { display: "none" },
          }}
        >
          <Grid
            container
            spacing={2}
            sx={{ flexWrap: "nowrap", minWidth: "100%" }}
          >
            {shifts.map((shift, idx) => (
              <Grid key={idx} sx={{ minWidth: { xs: 280, sm: 300, md: 300 } }}>
                <Card
                  elevation={1}
                  sx={{
                    borderRadius: 3,
                    border: "1px solid #e0e0e0",
                    boxShadow: "0 8px 20px rgba(0, 0, 0, 0.1)",
                    backgroundColor: "rgba(255, 255, 255, 0);",
                  }}
                >
                  <CardContent>
                    <Typography variant="subtitle1" fontWeight="bold">
                      {shift.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {shift.facility}
                    </Typography>
                    <Box display="flex" alignItems="center" mt={1}>
                      <CalendarMonthIcon fontSize="small" sx={{ mr: 1 }} />
                      <Typography variant="body2">{shift.date}</Typography>
                    </Box>
                    <Box display="flex" alignItems="center" mt={1}>
                      <AccessTimeIcon fontSize="small" sx={{ mr: 1 }} />
                      <Typography variant="body2">{shift.time}</Typography>
                    </Box>
                    <Box display="flex" alignItems="center" mt={1}>
                      <PersonIcon fontSize="small" sx={{ mr: 1 }} />
                      <Typography variant="body2">{shift.role}</Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        <IconButton
          onClick={() => scroll("right")}
          sx={{
            position: "absolute",
            right: 0,
            top: "50%",
            transform: "translateY(-50%)",
            zIndex: 1,
            backgroundColor: "#fff",
            boxShadow: 3,
            "&:hover": { backgroundColor: "#f5f5f5" },
          }}
        >
          <ArrowForwardIosIcon />
        </IconButton>
      </Box>
    </div>
  );
};

export default RecommendedShifts;
