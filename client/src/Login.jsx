import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

function Login({ setIsLoggedIn }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Use relative path for API requests
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ usernameOrEmail: email, password }),
      });
      const data = await res.json();
      if (data.success) {
        setIsLoggedIn(true);
        navigate("/donor-register");
      } else {
        setError(data.message || "Login failed!");
      }
    } catch {
      setError("Network error!");
    }
  };

  return (
    <div className="centered-container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} required />
        <button type="submit">Login</button>
      </form>
      <p>
        Don't have an account?
        <a href="#" onClick={e=>{e.preventDefault();navigate("/signup")}}>Signup</a>
      </p>
      {error && <div className="error-msg">{error}</div>}
    </div>
  );
}
export default Login;
