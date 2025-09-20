import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { PATIENTS, Patient } from "../data/patients";

export default function LoginPage() {
  const navigate = useNavigate();
  const [abha, setAbha] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false); // 👈 toggle state
  const [captcha, setCaptcha] = useState("");
  const [generatedCaptcha, setGeneratedCaptcha] = useState("");
  const [error, setError] = useState("");

  function generateCaptcha() {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    return Array.from({ length: 5 }, () =>
      chars[Math.floor(Math.random() * chars.length)]
    ).join("");
  }

  useEffect(() => {
    setGeneratedCaptcha(generateCaptcha());
  }, []);

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();

    if (!abha || !password) {
      setError("Please enter ABHA ID and password");
      return;
    }
    if (captcha !== generatedCaptcha) {
      setError("Captcha incorrect");
      return;
    }

    const patient = PATIENTS.find((p: Patient) => p.healthId === abha);
    if (!patient) {
      setError("Invalid ABHA ID");
      return;
    }

    if (password !== "password123") {
      setError("Invalid password");
      return;
    }

    setError("");
    localStorage.setItem("loggedInHealthId", patient.healthId);
    navigate("/patient");
  }

  return (
    <form
      onSubmit={handleLogin}
      style={{ padding: 20, maxWidth: 300, margin: "auto" }}
    >
      <h2>Login</h2>

      {/* ABHA ID input */}
      <input
        type="text"
        placeholder="ABHA ID"
        value={abha}
        onChange={(e) => setAbha(e.target.value)}
        style={{ display: "block", marginBottom: 10, width: "100%", padding: 8 }}
      />

      {/* Password with eye button */}
      <div style={{ position: "relative", marginBottom: 10 }}>
        <input
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: "100%", padding: "8px 36px 8px 8px" }}
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          style={{
            position: "absolute",
            right: 8,
            top: "50%",
            transform: "translateY(-50%)",
            border: "none",
            background: "transparent",
            cursor: "pointer",
            fontSize: 14,
          }}
        >
          {showPassword ? "🙈" : "👁️"}
        </button>
      </div>

      {/* Captcha */}
      <div style={{ marginBottom: 10 }}>
        <input
          type="text"
          placeholder="Captcha"
          value={captcha}
          onChange={(e) => setCaptcha(e.target.value)}
          style={{ width: "60%", padding: 8 }}
        />
        <span
          style={{
            marginLeft: 10,
            fontWeight: "bold",
            background: "#eee",
            padding: "6px 10px",
            borderRadius: 4,
          }}
        >
          {generatedCaptcha}
        </span>
      </div>

      {/* Error message */}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* Login button */}
      <button type="submit" style={{ padding: "8px 16px", width: "100%" }}>
        Login
      </button>

      {/* Register link */}
      <p style={{ marginTop: 15, fontSize: 14 }}>
        Don’t have an ABHA ID?{" "}
        <span
          style={{ color: "blue", cursor: "pointer", textDecoration: "underline" }}
          onClick={() => navigate("/register")}
        >
          Register Now
        </span>
      </p>
    </form>
  );
}
