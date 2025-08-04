import React from "react";
import { Grid, Card, CardContent, Typography, Box } from "@mui/material";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import DescriptionIcon from "@mui/icons-material/Description";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import StarIcon from "@mui/icons-material/Star";
import "./style.css";

const DashboardSummary = () => {
  const summary = [
    {
      label: "Upcoming Shifts",
      value: 3,
      icon: <CalendarMonthIcon sx={{ fontSize: 50, color: "primary.main" }} />,
    },
    {
      label: "Active Applications",
      value: 5,
      icon: <DescriptionIcon sx={{ fontSize: 50, color: "primary.main" }} />,
    },
    {
      label: "Hours This Month",
      value: 42,
      icon: <AccessTimeIcon sx={{ fontSize: 50, color: "primary.main" }} />,
    },
    {
      label: "Average Rating",
      value: "4.8/5.0",
      icon: <StarIcon sx={{ fontSize: 50, color: "primary.main" }} />,
    },
  ];

  return (
    <Box mb={2}>
      <Grid container spacing={3}>
        {summary.map((item, idx) => (
          <Grid item xs={12} sm={6} md={3} key={idx}>
            <Card sx={{ height: "100%", boxShadow: 3, borderRadius: 3 }}>
              <CardContent className="content">
                <Box display="flex" alignItems="center">
                  <Box mr={1} ml={1}>
                    {item.icon}
                  </Box>
                  <Box mr={1} ml={1}>
                    <Typography variant="h6" fontWeight="medium">
                      {item.label}
                    </Typography>
                    <Typography
                      variant="h5"
                      fontWeight="bold"
                      textAlign={"center"}
                    >
                      {item.value}
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default DashboardSummary;
