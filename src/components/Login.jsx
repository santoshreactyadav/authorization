import { useState } from "react";
import { TextField, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "john@mail.com",
    password: "changeme",
  });
  const { login, profile, loading } = useAuth();
  if (loading) return <div>Loading...</div>; // ⏳ Wait for profile check
  if (profile) {
    navigate("/profile");
    return null;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const credentials = {
      email: formData.email,
      password: formData.password,
    };
    await login(credentials);

    navigate("/profile");
  };
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <TextField
          type="text"
          name="email"
          label="Enter email"
          variant="outlined"
          value={formData.email}
          onChange={handleChange}
        />
        <br />
        <TextField
          type="password"
          name="password"
          label="Enter password"
          variant="outlined"
          value={formData.password}
          onChange={handleChange}
        />
        <br />
        <Button variant="outlined" type="submit">
          {loading ? "Loading..." : "Login"}
        </Button>
      </form>
    </div>
  );
};

export default Login;
