import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

function Signup({ setIsLoggedIn }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Use relative path for API requests
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ full_name: fullName, email, username, password }),
      });
      const data = await res.json();
      if (data.success) {
        setIsLoggedIn(true);
        navigate("/donor-register");
      } else {
        setError(data.message || "Signup failed!");
      }
    } catch {
      setError("Network error!");
    }
  };

  return (
    <div className="centered-container">
      <h2>Signup</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Full Name" value={fullName} onChange={e=>setFullName(e.target.value)} required />
        <input type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
        <input type="text" placeholder="Username" value={username} onChange={e=>setUsername(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} required />
        <button type="submit">Signup</button>
      </form>
      <p>
        Already have an account?
        <a href="#" onClick={e=>{e.preventDefault();navigate("/login")}}>Login</a>
      </p>
      {error && <div className="error-msg">{error}</div>}
    </div>
  );
}
export default Signup;
