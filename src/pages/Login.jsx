import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = () => {

    if (
      username === "Lailatul Chusna" &&
      password === "mie ayam"
    ) {

      localStorage.setItem("login", "true");

      navigate("/");

    } else {

      alert("Login gagal!");

    }

  };

  return (

    <div className="login-container">

      <h1>Login 🔐</h1>

      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleLogin}>
        Login
      </button>

    </div>

  );

}

export default Login;