import { getUser, clearUser } from "../utils/storage";
import { logoutUser } from "../auth";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const user = getUser();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logoutUser();
    clearUser();
    navigate("/");
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Dashboard</h1>

        <p style={styles.welcome}>Welcome 👋</p>

        <div style={styles.info}>
          <p><strong>Name:</strong> {user?.name}</p>
          <p><strong>Email:</strong> {user?.email}</p>
        </div>

        <button onClick={handleLogout} style={styles.logout}>
          Logout
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "radial-gradient(circle at center, #1f2a44, #0b0f1a)",
  },
  card: {
    padding: "40px",
    borderRadius: "16px",
    background: "rgba(20, 25, 40, 0.9)", // ✅ NO WHITE BORDER
    backdropFilter: "blur(10px)",
    boxShadow: "0 10px 40px rgba(0,0,0,0.8)",
    textAlign: "center",
    color: "#fff",
    width: "320px",
  },
  title: {
    fontSize: "22px",
    fontWeight: "bold",
    marginBottom: "10px",
  },
  welcome: {
    marginBottom: "15px",
  },
  info: {
    textAlign: "left",
    fontSize: "14px",
    marginBottom: "20px",
    color: "#aaa",
  },
  logout: {
    width: "100%",
    padding: "10px",
    borderRadius: "8px",
    border: "none",
    background: "#e53935",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "600",
  },
};

export default Dashboard;