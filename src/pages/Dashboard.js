import { useContext } from "react";
import { AuthContext } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const { role, signout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    signout();
    navigate("/login");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Dashboard</h1>

      <p>
        Logged in as: <strong>{role}</strong>
      </p>

      <div style={{ marginTop: "20px" }}>
        <button onClick={() => navigate("/rooms")}>
          View Rooms
        </button>

        {role === "USER" && (
          <button
            style={{ marginLeft: "10px" }}
            onClick={() => navigate("/bookings")}
          >
            My Bookings
          </button>
        )}

        {role === "ADMIN" && (
          <button
            style={{ marginLeft: "10px" }}
            onClick={() => navigate("/bookings")}
          >
            Manage Bookings
          </button>
        )}
      </div>

      <hr style={{ margin: "30px 0" }} />

      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}
