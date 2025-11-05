import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

function Login({ setIsLoggedIn }) {
  const [usernameOrEmail, setUsernameOrEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch("http://localhost:3000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ usernameOrEmail, password }),
      });
      const data = await res.json();
      if (data.success) {
        setIsLoggedIn(true);
        navigate("/register-donor");
      } else {
        setError(data.error || "Login failed!");
      }
    } catch {
      setError("Network error!");
    }
  };

  return (
    <div className="centered-container">
      <h2 style={{color:"#B80000"}}>Blood Donor Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username or Email"
          value={usernameOrEmail}
          onChange={e => setUsernameOrEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />
        <button type="submit" className="blood-btn">Login</button>
      </form>
      <p style={{marginTop:10}}>
        Not registered?{" "}
        <a href="#" onClick={e=>{e.preventDefault();navigate("/signup")}} style={{color:"#B80000"}}>Signup</a>
      </p>
      {error && <div className="error-msg">{error}</div>}
    </div>
  );
}
export default Login;
