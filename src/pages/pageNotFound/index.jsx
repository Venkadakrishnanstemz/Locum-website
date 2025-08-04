import React, { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
import CustomButton from "../../components/atoms/customButton";
import { useSelector } from "react-redux";

const NotFoundPage = () => {
  const baseURL = useSelector((state) => state.user.baseURL);
  const [navigate, setNavigate] = useState();

  useEffect(() => {
    setNavigate(baseURL);
  }, [baseURL]);
  return (
    <Box
      display="flex"
      flexDirection="column"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
    >
      <Typography variant="h1">404</Typography>
      <Typography variant="h6" gutterBottom>
        Page Not Found
      </Typography>
      <CustomButton to={navigate}>Go to Home</CustomButton>
    </Box>
  );
};

export default NotFoundPage;
