import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

function Signup({ setIsLoggedIn }) {
  const [full_name, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch("http://localhost:3000/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ full_name, email, username, password }),
      });
      const data = await res.json();
      if (data.success) {
        setIsLoggedIn(true);
        navigate("/register-donor");
      } else {
        setError(data.error || "Signup failed!");
      }
    } catch {
      setError("Network error!");
    }
  };

  return (
    <div className="centered-container">
      <h2 style={{color:"#B80000"}}>Register as Donor</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Full Name"
          value={full_name}
          onChange={e => setFullName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />
        <button type="submit" className="blood-btn">Signup</button>
      </form>
      <p style={{marginTop:10}}>
        Already registered?{" "}
        <a href="#" onClick={e=>{e.preventDefault();navigate("/login")}} style={{color:"#B80000"}}>Login</a>
      </p>
      {error && <div className="error-msg">{error}</div>}
    </div>
  );
}
export default Signup;
