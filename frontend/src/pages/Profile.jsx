
import { Link, useNavigate } from "react-router-dom";
import "../App.css";

function Profile() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "null");

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  }

  return (
    <div className="profile-page">
      <div className="profile-card">
        <div className="profile-avatar">👩🏻</div>

        <h1>My Profile</h1>

        <p className="profile-subtitle">
          Your personal PregnancyCare account
        </p>

        <div className="profile-details">
          <div className="profile-detail">
            <span>Full Name</span>
            <strong>{user?.name || "Not available"}</strong>
          </div>

          <div className="profile-detail">
            <span>Email Address</span>
            <strong>{user?.email || "Not available"}</strong>
          </div>

          <div className="profile-detail">
            <span>Account</span>
            <strong>PregnancyCare Member 💗</strong>
          </div>
        </div>

        <Link to="/home" className="profile-button">
          Go to Dashboard
        </Link>

        <button
          onClick={handleLogout}
          className="logout-button"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Profile;
