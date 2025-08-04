import React, { useContext } from "react";
import { Typography } from "@mui/material";
import TabNavigateContext from "../../atoms/tabNavigateContext";
import CustomButton from "../../atoms/customButton";

const UpcomingShiftsTable = () => {
  const { handleChange } = useContext(TabNavigateContext);
  const shifts = [
    {
      facility: "Chennai QMC",
      date: "Apr 18, 2025",
      time: "8:00 AM - 4:00 PM",
      specialty: "Internal Medicine",
      status: "applied",
    },
    {
      facility: "Chennai QMC",
      date: "Apr 20, 2025",
      time: "9:00 AM - 5:00 PM",
      specialty: "Internal Medicine",
      status: "confirmed",
    },
    {
      facility: "Kochi QMC",
      date: "Apr 30, 2025",
      time: "9:00 AM - 5:00 PM",
      specialty: "Internal Medicine",
      status: "apply",
    },
    {
      facility: "Mumbai QMC",
      date: "May 31, 2025",
      time: "9:00 AM - 5:00 PM",
      specialty: "Internal Medicine",
      status: "rejected",
    },
  ];

  return (
    <div
      className="card mb-4"
      style={{
        borderRadius: "1rem",
        boxShadow: "0 8px 20px rgba(0, 0, 0, 0.1)",
        overflow: "hidden",
      }}
    >
      <div className="card-header d-flex justify-content-between align-items-center">
        <Typography>Upcoming Shifts</Typography>
        <CustomButton variant="text" onClick={() => handleChange(null, 2)}>
          View all
        </CustomButton>
      </div>
      <div
        className="table-responsive"
        style={{ maxHeight: "170px", overflowY: "auto" }}
      >
        <table className="table table-hover mb-0">
          <thead className="table-light">
            <tr className="text-center">
              <th>Facility</th>
              <th>Date</th>
              <th>Time</th>
              <th>Specialty</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {shifts.map((shift, index) => (
              <tr key={index} className="text-center">
                <td>{shift.facility}</td>
                <td>{shift.date}</td>
                <td>{shift.time}</td>
                <td>{shift.specialty}</td>
                <td>
                  {shift.status === "applied" ? (
                    <CustomButton>Applied</CustomButton>
                  ) : shift.status === "rejected" ? (
                    <CustomButton>Not Confirmed</CustomButton>
                  ) : shift.status === "confirmed" ? (
                    <CustomButton>Confirmed</CustomButton>
                  ) : (
                    <CustomButton>Apply</CustomButton>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UpcomingShiftsTable;
