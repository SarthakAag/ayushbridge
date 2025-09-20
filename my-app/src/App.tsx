import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginPage from "./components/LoginPage";
import PatientPage from "./components/PatientPage";

function injectStyles() {
  const css = `
  body{font-family:Inter, sans-serif;margin:0;background:#f7fafc}
  .topbar{background:#e07b1f;padding:12px 20px;color:#fff;font-weight:600}
  `;
  const s = document.createElement("style");
  s.innerHTML = css;
  document.head.appendChild(s);
}

export default function App() {
  useEffect(() => injectStyles(), []);
  return (
    <BrowserRouter>
      <div className="topbar">ABHA Mock — Patient Viewer</div>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/patient" element={<PatientPage />} />
      </Routes>
    </BrowserRouter>
  );
}
