import { Button, TextField, Container, Typography } from "@mui/material";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Login";
  }, []);

  const handleLogin = () => {
    if (email === "user@gmail.com" && password === "password123") {
      localStorage.setItem("user", JSON.stringify({ email }));
      navigate("/home");
    } else {
      alert("Sai tài khoản hoặc mật khẩu");
    }
  };

  return (
    <Container maxWidth="sm">
      <Typography variant="h4" sx={{ mt: 5 }}>Login</Typography>

      <TextField
        label="Email"
        fullWidth
        sx={{ mt: 2 }}
        onChange={(e) => setEmail(e.target.value)}
      />

      <TextField
        label="Password"
        type="password"
        fullWidth
        sx={{ mt: 2 }}
        onChange={(e) => setPassword(e.target.value)}
      />

      <Button
        variant="contained"
        fullWidth
        sx={{ mt: 3 }}
        onClick={handleLogin}
      >
        Login
      </Button>
    </Container>
  );
}

export default Login;
