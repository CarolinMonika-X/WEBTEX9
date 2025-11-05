import { useState } from "react";
import "./App.css";

const BLOOD_GROUPS = [
  "A+",
  "A-",
  "B+",
  "B-",
  "O+",
  "O-",
  "AB+",
  "AB-"
];

function DonorRegister() {
  const [form, setForm] = useState({
    name: "",
    bloodGroup: "",
    contact: "",
    city: "",
  });
  const [msg, setMsg] = useState("");

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setMsg('');
    try {
      const res = await fetch("http://localhost:3000/api/donors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data._id) {
        setMsg("Donor registered!");
        setForm({ name: "", bloodGroup: "", contact: "", city: "" });
      } else {
        setMsg(data.error || "Registration error!");
      }
    } catch {
      setMsg("Network error!");
    }
  };

  const handleClear = () => {
    setForm({ name: "", bloodGroup: "", contact: "", city: "" });
    setMsg("");
  };

  return (
    <div className="centered-container">
      <h2 style={{color:"#B80000"}}>Blood Donation Registration</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Donor Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <select
          name="bloodGroup"
          value={form.bloodGroup}
          onChange={handleChange}
          required
        >
          <option value="">Select Blood Group</option>
          {BLOOD_GROUPS.map(bg => (
            <option key={bg} value={bg}>{bg}</option>
          ))}
        </select>

        <input
          type="text"
          name="contact"
          placeholder="Contact Number"
          value={form.contact}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="city"
          placeholder="City"
          value={form.city}
          onChange={handleChange}
          required
        />
        <div style={{ display: "flex", gap: 10 }}>
          <button type="submit" className="blood-btn" style={{ flex: 1 }}>Register Donor</button>
          <button type="button" onClick={handleClear} className="blood-btn" style={{ flex: 1, background: "#bbb", color: "#333" }}>Clear</button>
        </div>
      </form>
      {msg && <div className={msg === "Donor registered!" ? "success-msg" : "error-msg"}>{msg}</div>}
    </div>
  );
}

export default DonorRegister;
