import { useState } from "react";
import { TextField, Button, Container, Typography, Card, Select, MenuItem, InputLabel, FormControl } from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Signin = () => {
  const [name, setName] = useState("");
  const [uname, setUName] = useState("");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [role, setRole] = useState(""); // New state for the role
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const base_URL = "https://localhost:7253/api/";

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
  
    if (!name || !email || !password || !confirmPassword || !phoneNumber || !role) {
      setError("All fields are required.");
      setLoading(false);
      return;
    }
  
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      setLoading(false);
      return;
    }
    console.log({
      UserName: name,
      Name: name,
      Email: email,
      Password: password,
      PhoneNumber: phoneNumber,
      Role: role
    });
  
    try {
      const response = await axios.post(`${base_URL}Auth/register`, {
        UserName: name,
        Name: name,
        Email: email,
        Password: password,
        PhoneNumber: phoneNumber,
        Role: role
      });
  
      if (response.status === 200) {
        // success message or redirect
        navigate("/login");
      }
    } catch (error) {
      setError("Registration failed. Please check your data.");
    } finally {
      setLoading(false);
    }
  };
  
  

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-blue-500 to-teal-400">
      <Container className="flex justify-center items-center">
        <Card className="p-8 shadow-2xl w-96 bg-white rounded-xl">
          <Typography variant="h4" className="text-center font-bold text-gray-800 mb-4">
            Register
          </Typography>

          {error && (
            <Typography color="error" className="text-center mb-4">
              {error}
            </Typography>
          )}
 <TextField
            fullWidth
            label="user Name"
            margin="normal"
            value={uname}
            onChange={(e) => setUName(e.target.value)}
          />
          <TextField
            fullWidth
            label="Full Name"
            margin="normal"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <TextField
            fullWidth
            label="Full Name"
            margin="normal"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <TextField
            fullWidth
            label="Email"
            margin="normal"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <TextField
            fullWidth
            label="Phone Number"
            margin="normal"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
          />
          <TextField
            fullWidth
            label="Password"
            type="password"
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <TextField
            fullWidth
            label="Confirm Password"
            type="password"
            margin="normal"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          {/* Role selection */}
          <FormControl fullWidth margin="normal">
            <InputLabel>Role</InputLabel>
            <Select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              label="Role"
            >
              <MenuItem value="Admin">Admin</MenuItem>
              <MenuItem value="User">User</MenuItem>
              <MenuItem value="Manager">Manager</MenuItem>
              {/* Add more roles as needed */}
            </Select>
          </FormControl>

          <Button
            variant="contained"
            color="primary"
            fullWidth
            className="mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg"
            onClick={handleRegister}
            disabled={loading}
          >
            {loading ? "Registering..." : "Register"}
          </Button>
        </Card>
      </Container>  
    </div>
  );
};

export default Signin;
