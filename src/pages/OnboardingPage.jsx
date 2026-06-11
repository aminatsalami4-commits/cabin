import { Carousel } from "react";
import { useNavigate } from "react-router-dom";

function OnboardingPage() {

  const navigate = useNavigate();

  return (
    <div className="onboarding-screen">

      <Carousel indicators={true} controls={false} interval={null}>

        <Carousel.Item>

          <div className="dashboard-preview">

            <div className="mini-card">
              <h6>Burn Rate</h6>
              <h4>₦4.2M</h4>
            </div>

            <div className="mini-card">
              <h6>Runway</h6>
              <h4>8.4</h4>
            </div>

            <div className="mini-card">
              <h6>CAC</h6>
              <h4>₦12,600</h4>
            </div>

          </div>

          <h1 className="hero-title">
            Your AI CFO,<br />
            right in your pocket.
          </h1>

          <p className="hero-subtitle">
            Cabin automates your finances, tracks your spend,
            and gives you real-time clarity.
          </p>

        </Carousel.Item>

        <Carousel.Item>

          <div className="dashboard-preview second-slide">
            <h3>Smart Financial Reports</h3>
          </div>

          <h1 className="hero-title">
            Instant Reports
          </h1>

          <p className="hero-subtitle">
            Generate board-ready reports instantly.
          </p>

        </Carousel.Item>

        <Carousel.Item>

          <div className="dashboard-preview third-slide">
            <h3>WhatsApp Integration</h3>
          </div>

          <h1 className="hero-title">
            Finance Through Chat
          </h1>

          <p className="hero-subtitle">
            Ask questions naturally and get answers instantly.
          </p>

        </Carousel.Item>

      </Carousel>

      <div className="px-4">

        <button
          className="btn btn-purple w-100 mb-3"
          onClick={() => navigate("/chat")}
        >
          Get Started →
        </button>

        <button className="btn btn-outline-purple w-100">
          Connect WhatsApp
        </button>

      </div>

    </div>
  );
}

export default OnboardingPage;