import React, { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "./style.css";
import dayjs from "dayjs";
import { Typography } from "@mui/material";

const AvailabilityCalendar = () => {
  const [date, setDate] = useState(dayjs().toDate());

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

  return (
    <div className="card shadow-sm availability-calendar-card">
      <div className="card-body">
        <Typography>Availability Calendar</Typography>
        <Calendar
          onChange={(newDate) => setDate(dayjs(newDate).toDate())}
          value={date}
          tileContent={tileContent}
          prev2Label={null}
          next2Label={null}
          className="react-calendar"
        />

        <div className="mt-3 d-flex flex-wrap gap-3">
          <span className="legend">
            <span className="status-circle confirmed me-1"></span>Confirmed
          </span>
          <span className="legend">
            <span className="status-circle pending me-1"></span>Pending Shift
          </span>
          <span className="legend">
            <span className="status-circle available me-1"></span>Available
          </span>
          <span className="legend">
            <span className="status-circle unavailable me-1"></span>Unavailable
          </span>
        </div>
      </div>
    </div>
  );
};

export default AvailabilityCalendar;
