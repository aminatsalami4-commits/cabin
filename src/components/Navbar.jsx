import React from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-light bg-white px-3 py-3 shadow-sm">
      <div className="container-fluid d-flex justify-content-between align-items-center">

        {/* Logo */}
        <div className="d-flex align-items-center gap-2">
          <div
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "8px",
              backgroundColor: "#111",
            }}
          ></div>
          <span className="fw-bold fs-5">CABIN</span>
        </div>

        {/* Links (desktop) */}
        <div className="d-none d-md-flex gap-3 align-items-center">
          <NavLink to="/" className="text-dark text-decoration-none">
            Splash
          </NavLink>

          <NavLink to="/onboarding" className="text-dark text-decoration-none">
            Onboarding
          </NavLink>

          <NavLink to="/chat" className="text-dark text-decoration-none">
            Chat
          </NavLink>
        </div>

        {/* Mobile menu button (optional future dropdown) */}
        <button className="btn btn-outline-dark btn-sm d-md-none">
          ☰
        </button>

      </div>
    </nav>
  );
}