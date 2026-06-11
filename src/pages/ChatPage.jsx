function ChatPage() {
  return (
    <div className="chat-page">

      <div className="chat-container">

        <div className="message bot">

          <p>
            You spent ₦180,000 on AWS today.
          </p>

          <div className="categories">

            <button className="btn btn-light">
              Hosting
            </button>

            <button className="btn btn-light">
              Software
            </button>

            <button className="btn btn-light">
              Operations
            </button>

          </div>

        </div>

        <div className="message user">
          Hosting
        </div>

        <div className="message bot">
          Done. I've categorized this as Hosting.
        </div>

        <div className="financial-card">

          <h5>Financial Impact</h5>

          <div className="row mt-3">

            <div className="col-4">
              <small>Burn Rate</small>
              <h6>₦4.2M/mo</h6>
            </div>

            <div className="col-4">
              <small>Runway</small>
              <h6>8.4 months</h6>
            </div>

            <div className="col-4">
              <small>Cash Balance</small>
              <h6>₦24.8M</h6>
            </div>

          </div>

        </div>

      </div>

      <div className="chat-input">

        <button className="plus-btn">
          +
        </button>

        <input
          type="text"
          placeholder="Ask Cabin anything..."
        />

        <button className="mic-btn">
          🎤
        </button>

      </div>

    </div>
  );
}

export default ChatPage;