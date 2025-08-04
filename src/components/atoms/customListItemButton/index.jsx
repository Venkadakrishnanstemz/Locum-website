import React from "react";
import { ListItemButton, ListItemText } from "@mui/material";
import { Link } from "react-router-dom";

const CommonListItemButton = ({ to, primaryText, onClick, sx, ...props }) => {
  const commonSx = {
    "&:hover": {
      backgroundColor: "#9ba6a8",
      borderRadius: 1,
    },
    ...sx,
  };

  if (to) {
    return (
      <ListItemButton component={Link} to={to} sx={commonSx} {...props}>
        <ListItemText primary={primaryText} />
      </ListItemButton>
    );
  }

  return (
    <ListItemButton onClick={onClick} sx={commonSx} {...props}>
      <ListItemText primary={primaryText} />
    </ListItemButton>
  );
};

export default CommonListItemButton;
