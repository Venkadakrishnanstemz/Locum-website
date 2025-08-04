import React, { Suspense, lazy } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { LinearProgress } from "@mui/material";
import ProtectedRoute from "./components/ProtectedRoute";
import NotFoundPage from "./pages/pageNotFound";
import UserProfile from "./components/customTabs/profile";

const LoginPage = lazy(() => import("./pages/login"));
const Dashboard = lazy(() => import("./pages/landingScreen"));
// const UserProfile = lazy(() => import("./components/customTabs/profile"))
const RouterApp = () => {
  return (
    <Router>
      <Suspense fallback={<LinearProgress />}>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          {/* <Route element={<ProtectedRoute />}> */}
          <Route path="/userDashboard" element={<Dashboard />} />
          <Route path="/Profile" element={<UserProfile />} />
          {/* </Route> */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </Router>
  );
};

export default RouterApp;
