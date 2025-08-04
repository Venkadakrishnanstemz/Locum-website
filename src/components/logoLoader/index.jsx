import React from "react";
import "./style.css";

const LogoLoader = () => {
  return (
    <div className="logo-loader-overlay">
      <img
        src="/src/assets/medlink.png"
        alt="Loading..."
        className="logo-dim"
      />
    </div>
  );
};

export default LogoLoader;
