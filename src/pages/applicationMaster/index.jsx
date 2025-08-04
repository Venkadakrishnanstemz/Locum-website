import { Box, Typography, Tab, Tabs, Paper, Button } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { useState } from "react";
import CustomButton from "../../components/atoms/customButton";

const rows = [
  {
    id: 1,
    facility: "Chennai QMC",
    date: "Apr 18, 2025",
    time: "8:00 AM - 4:00 PM",
    rate: 45,
    status: "applied",
  },
  {
    id: 2,
    facility: "Chennai QMC",
    date: "Apr 20, 2025",
    time: "9:00 AM - 5:00 PM",
    rate: 66,
    status: "confirmed",
  },
  {
    id: 3,
    facility: "Kochi QMC",
    date: "Apr 30, 2025",
    time: "9:00 AM - 5:00 PM",
    rate: 23,
    status: "Pending",
  },
  {
    id: 4,
    facility: "Mumbai QMC",
    date: "May 31, 2025",
    time: "9:00 AM - 5:00 PM",
    rate: 35,
    status: "rejected",
  },
];

const columns = [
  {
    field: "time",
    headerName: "Shift",
    flex: 1,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "date",
    headerName: "Date",
    flex: 1,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "rate",
    headerName: "Hourly Rate",
    flex: 1,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "status",
    headerName: "Status",
    flex: 1,
    headerAlign: "center",
    align: "center",
    renderCell: (params) => {
      const status = params.row.status;
      const textClr =
        status === "confirmed"
          ? "green"
          : status === "rejected"
          ? "red"
          : status === "applied"
          ? "#FFA500"
          : "#000000";
      return <p style={{ color: textClr }}>{status.toUpperCase()}</p>;
    },
  },
  {
    field: "facility",
    headerName: "Facility",
    flex: 1,
    headerAlign: "center",
    align: "center",
  },
  {
    field: "actions",
    headerName: "Actions",
    flex: 1,
    headerAlign: "center",
    align: "center",
    renderCell: (params) => {
      const status = params.row.status;

      if (status === "applied") {
        return <CustomButton>Applied</CustomButton>;
      } else if (status === "rejected") {
        return <CustomButton>Not Confirmed</CustomButton>;
      } else if (status === "confirmed") {
        return <CustomButton>Confirmed</CustomButton>;
      } else {
        return <CustomButton>Apply</CustomButton>;
      }
    },
  },
];

export default function ApplicationMaster() {
  const [tabValue, setTabValue] = useState(0);

  const handleTabChange = (e, newValue) => setTabValue(newValue);

  const getFilteredRows = () => {
    switch (tabValue) {
      case 1:
        return rows.filter((row) => row.status === "Pending");
      case 2:
        return rows.filter((row) => row.status === "applied");
      case 3:
        return rows.filter((row) => row.status === "rejected");
      default:
        return rows;
    }
  };

  return (
    <Box sx={{ p: 2, width: "100%", bgcolor: "#f9f9f9" }}>
      <Typography variant="h6" gutterBottom fontWeight="bold">
        My Applications
      </Typography>

      <Paper elevation={1} sx={{ borderRadius: 2, mb: 2 }}>
        <Tabs
          value={tabValue}
          onChange={handleTabChange}
          variant="fullWidth"
          indicatorColor="primary"
          textColor="primary"
        >
          <Tab label="All" />
          <Tab label="Pending" />
          <Tab label="Approved" />
          <Tab label="Rejected" />
        </Tabs>
      </Paper>

      <Paper
        elevation={1}
        sx={{ height: "calc(100vh - 180px)", borderRadius: 2 }}
      >
        <DataGrid
          rows={getFilteredRows()}
          columns={columns}
          pageSize={10}
          rowsPerPageOptions={[10, 25, 50, 100]}
          disableSelectionOnClick
          sx={{
            border: "none",
            fontFamily: "inherit",
            "& .MuiDataGrid-columnHeaders": {
              backgroundColor: "#f5f5f5",
              fontWeight: "bold",
            },
            "& .MuiDataGrid-footerContainer": {
              justifyContent: "flex-end",
              paddingRight: 2,
            },
            "& .MuiTablePagination-toolbar": {
              justifyContent: "flex-end",
            },
            "& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows":
              {
                marginTop: "auto",
                marginBottom: "auto",
              },
          }}
        />
      </Paper>
    </Box>
  );
}
