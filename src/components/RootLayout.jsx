import React from "react";
import { NavLink, Outlet } from "react-router-dom";

const RootLayout = () => {
  return (
    <>
      <nav
        style={{
          padding: "10px 20px",
          backgroundColor: "#3a7ff3",
          color: "white",
        }}
      >
        <NavLink
          to="/"
          style={({ isActive }) => ({
            color: isActive ? "yellow" : "white",
            marginRight: "20px",
            textDecoration: "none",
            fontWeight: "bold",
          })}
        >
          🏠 Dashboard
        </NavLink>
        <span style={{ color: "#ccc" }}>| Modern AG Grid Implementation</span>
      </nav>
      <div className="content">
        <Outlet />
      </div>
    </>
  );
};

export default RootLayout;
