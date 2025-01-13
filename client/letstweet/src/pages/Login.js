import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

function Login({ setLoggedIn }) {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (username === "" || password === "")
      return toast.error("The given fields cannot be left blank");
    try {
      const response = await axios.post("http://localhost:5000/login", {
        username,
        password,
      });
      if (response.status === 200) {
        setLoggedIn(true);
        const token = response.data.token;
        localStorage.setItem("token", token);
        localStorage.setItem("username", response.data.username);
        setUsername("");
        setPassword("");
        toast.success("Loggedin Successfully");
        return navigate("/");
      }
    } catch (e) {
      if (e.status === 404)
        return toast.error("User with the given username does not exist");
      toast.error("Login Failed! invalid credentials");
    }
  };

  return (
    <form method="POST" onSubmit={handleSubmit}>
      <h3>Login Here</h3>
      <div className="label-input">
        <label htmlFor="username">Username</label>
        <input
          type="text"
          name="username"
          id="username"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
      </div>
      <div className="label-input">
        <label htmlFor="password">Password</label>
        <input
          type="password"
          name="password"
          id="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <button type="submit">Login</button>
    </form>
  );
}

export default Login;
