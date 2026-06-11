import Navbar from "../components/Navbar";

export default function Home() {
  return (
    <div className="bg-light min-vh-100">

      <Navbar />

      <div className="container py-4">

        <h4 className="fw-bold">Welcome 👋</h4>
        <p className="text-muted">Manage your Cabin account easily</p>

        {/* Hero Card */}
        <div className="card border-0 shadow-sm p-3 mb-4">
          <h6 className="text-muted">Your Balance</h6>
          <h2 className="fw-bold">₦ 120,000.00</h2>
        </div>

        {/* Actions */}
        <div className="row g-3">

          <div className="col-6">
            <div className="card p-3 text-center shadow-sm border-0">
              <div>➕</div>
              <small>Add Money</small>
            </div>
          </div>

          <div className="col-6">
            <div className="card p-3 text-center shadow-sm border-0">
              <div>💸</div>
              <small>Send Money</small>
            </div>
          </div>

          <div className="col-6">
            <div className="card p-3 text-center shadow-sm border-0">
              <div>🏦</div>
              <small>Virtual Account</small>
            </div>
          </div>

          <div className="col-6">
            <div className="card p-3 text-center shadow-sm border-0">
              <div>📊</div>
              <small>History</small>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}