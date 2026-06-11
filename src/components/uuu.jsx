import React from "react";
import Navbar from "./Navbar";

export default function Home() {
  return (
    <div className="bg-light min-vh-100">

      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <div className="container px-3 py-4">

        {/* Welcome Section */}
        <div className="mb-4">
          <h4 className="fw-bold">Good morning 👋</h4>
          <p className="text-muted mb-0">
            Welcome back to your Cabin dashboard
          </p>
        </div>

        {/* Balance Card */}
        <div
          className="card border-0 shadow-sm mb-4"
          style={{
            borderRadius: "16px",
            background: "linear-gradient(135deg, #111, #333)",
            color: "#fff",
          }}
        >
          <div className="card-body">
            <p className="mb-1 text-light">Available Balance</p>
            <h2 className="fw-bold">₦ 120,000.00</h2>

            <div className="d-flex justify-content-between mt-3">
              <small>**** 1234</small>
              <small>Cabin Wallet</small>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="row g-3 mb-4">

          <div className="col-6">
            <div className="card text-center p-3 shadow-sm border-0">
              <div style={{ fontSize: "24px" }}>➕</div>
              <small className="mt-2">Add Money</small>
            </div>
          </div>

          <div className="col-6">
            <div className="card text-center p-3 shadow-sm border-0">
              <div style={{ fontSize: "24px" }}>💸</div>
              <small className="mt-2">Send Money</small>
            </div>
          </div>

          <div className="col-6">
            <div className="card text-center p-3 shadow-sm border-0">
              <div style={{ fontSize: "24px" }}>🏦</div>
              <small className="mt-2">Virtual Account</small>
            </div>
          </div>

          <div className="col-6">
            <div className="card text-center p-3 shadow-sm border-0">
              <div style={{ fontSize: "24px" }}>📊</div>
              <small className="mt-2">History</small>
            </div>
          </div>

        </div>

        {/* Recent Activity */}
        <div>
          <h6 className="fw-bold mb-3">Recent Activity</h6>

          <div className="card border-0 shadow-sm mb-2">
            <div className="card-body d-flex justify-content-between">
              <div>
                <small className="fw-bold">Netflix Subscription</small>
                <br />
                <small className="text-muted">Today</small>
              </div>
              <span className="text-danger fw-bold">-₦3,500</span>
            </div>
          </div>

          <div className="card border-0 shadow-sm">
            <div className="card-body d-flex justify-content-between">
              <div>
                <small className="fw-bold">Wallet Top-up</small>
                <br />
                <small className="text-muted">Yesterday</small>
              </div>
              <span className="text-success fw-bold">+₦20,000</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}