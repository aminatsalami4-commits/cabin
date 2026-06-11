import { useNavigate } from "react-router-dom";

function SplashPage() {
  const navigate = useNavigate();

  return (
    <div className="splash-screen">

      <div className="logo-wrapper">
        <div className="logo-circle">
          <h1>C</h1>
        </div>

        <h1 className="brand">CABIN</h1>

        <p className="tagline">
          AI-powered CFO for startup founders
        </p>

        <div className="stats-container">

          <div className="stat-card">
            <small>Runway</small>
            <h5>8.4 months</h5>
          </div>

          <div className="stat-card">
            <small>Burn Rate</small>
            <h5>₦4.2M/mo</h5>
          </div>

          <div className="stat-card">
            <small>Cash Balance</small>
            <h5>₦24.8M</h5>
          </div>

        </div>

        <p className="loading">
          Preparing your financial cockpit...
        </p>
      </div>

    </div>
  );
}

export default SplashPage;