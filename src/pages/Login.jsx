import { useState } from "react";
import klLogo from "../assets/kl-logo.png";

function Login() {
  const [step, setStep] = useState("role");
  const [role, setRole] = useState("");
  const [user, setUser] = useState("");

  const selectRole = (r) => {
    setRole(r);
    setStep("login");
  };

  const login = () => {
    localStorage.setItem("role", role);
    localStorage.setItem("user", user);
    window.location.reload();
  };

  const signup = () => {
    alert("Account created! Please login.");
    setStep("login");
  };

  return (
    <div className="auth-container">
      <div className="login-wrapper">

        {/* ✅ PROJECT TITLE (ABOVE LOGO) */}
        <h1 className="project-title">
          Web-Based Student Group Project Management Platform
        </h1>

        {/* ✅ KL UNIVERSITY LOGO */}
        <img
          src={klLogo}
          alt="KL University Logo"
          className="kl-logo-center"
        />

        {step === "role" && (
          <div className="card hover-box">
            <h2>Select Role</h2>
            <button className="red-btn" onClick={() => selectRole("student")}>
              Login as Student
            </button>
            <button className="red-btn" onClick={() => selectRole("teacher")}>
              Login as Teacher
            </button>
          </div>
        )}

        {step === "login" && (
          <div className="card hover-box">
            <h2>{role.toUpperCase()} Login</h2>
            <input
              placeholder="Username"
              onChange={(e) => setUser(e.target.value)}
            />
            <input type="password" placeholder="Password" />
            <button className="red-btn" onClick={login}>
              Login
            </button>
            <p className="link" onClick={() => setStep("signup")}>
              Don’t have an account? Sign up
            </p>
          </div>
        )}

        {step === "signup" && (
          <div className="card hover-box">
            <h2>Create Account</h2>
            <input placeholder="Username" />
            <input type="password" placeholder="Password" />
            <button className="red-btn" onClick={signup}>
              Sign Up
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Login;