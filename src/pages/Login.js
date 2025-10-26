import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  function submit(e) {
    e.preventDefault();
    // dummy login — store user name in localStorage
    localStorage.setItem("user_demo", email || "guest");
    navigate("/");
  }

  return (
    <div className="page login">
      <h2>Login (Demo)</h2>
      <form className="form small" onSubmit={submit}>
        <label>Email <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" /></label>
        <label>Password <input type="password" placeholder="demo" /></label>
        <div className="form-actions">
          <button type="submit">Login</button>
        </div>
      </form>
    </div>
  );
}
