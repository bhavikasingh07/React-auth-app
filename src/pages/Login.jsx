import { loginWithGoogle } from "../auth";
import { saveUser, getUser } from "../utils/storage";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

function Login() {
  const navigate = useNavigate();

  useEffect(() => {
    const user = getUser();
    if (user) navigate("/dashboard");
  }, []);

  const handleLogin = async () => {
    const user = await loginWithGoogle();
    saveUser(user);
    navigate("/dashboard");
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Welcome to Firebase Auth</h1>
        <p style={styles.subtitle}>Sign in to continue.</p>

        <button onClick={handleLogin} style={styles.button}>
          <img
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            alt="google"
            style={{ width: "20px", height: "20px" }}
          />
          <span>Sign in with Google</span>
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
  subtitle: {
    color: "#aaa",
    marginBottom: "20px",
  },
  button: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    width: "100%",
    padding: "10px",
    borderRadius: "8px",
    border: "none",
    background: "#fff",
    cursor: "pointer",
    fontWeight: "600",
  },
};

export default Login;