  import React, { useEffect } from "react";
  import { Box } from "@mui/material";
  import { connect } from "react-redux";
  import { logout } from "../../redux/authSlices";
  import BasicTabs from "../../components/customTabs";
  import apiClient from "../../api/apiClient";
import { useNavigate } from "react-router-dom";

  const Dashboard = ({ userData, handleLogout, userURL, selectedTab }) => {
    const navigate = useNavigate();
    useEffect(() => {
      const fetchData = async () => {
        try {
          await apiClient.get("users/user/sample");
          // const data = response.data;
        } catch (error) {
          console.error("Error fetching data:", error);
        }
      };

      fetchData();
    }, []);

    const logoutAndRedirect = () => {
    handleLogout(); 
    navigate("/"); 
  };

    return (
      <Box>
        <BasicTabs
          userData={userData}
          handleLogout={logoutAndRedirect}
          userURL={userURL}
          selectedTab={selectedTab}
        />
      </Box>
    );
  };

  const mapStateToProps = (state) => ({
    userData: state.user.userData,
    userURL: state.user.userURL,
    token: state.auth.token,
    refreshToken: state.auth.refreshToken,
    selectedTab: state.user.selectedTab,
  });

  const mapDispatchToProps = (dispatch) => ({
    handleLogout: () => dispatch(logout()),
  });

  export default connect(mapStateToProps, mapDispatchToProps)(Dashboard);
