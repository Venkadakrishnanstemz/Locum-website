import React from "react";
import DashboardSummary from "../../components/dashboard/summary";
import UpcomingShiftsTable from "../../components/dashboard/upCommingShiftCards";
import RecommendedShifts from "../../components/dashboard/recommendedShifts";
import AvailabilityCalendar from "../../components/dashboard/AvailabilityCalendar";

const Dashboard = () => {
  return (
    <div className="container-fluid mt-4 px-4">
      <div className="row gx-4">
        <div className="col-12 col-xl-9">
          <DashboardSummary />
          <UpcomingShiftsTable />
        </div>
        <div className="col-12 col-xl-3">
          <AvailabilityCalendar />
        </div>
        <div className="mb-4">
          <RecommendedShifts />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
