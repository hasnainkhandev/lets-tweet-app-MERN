import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

function Register({ setUsers }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (username === "" || password === "")
      return toast.error("The given fields cannot be left blank");
    try {
      const response = await axios.post("http://localhost:5000/register", {
        username,
        password,
      });
      if (response.status === 201) {
        setUsername("");
        setPassword("");
        return toast.success("Registered Successfully, Now log in");
      } else {
        return toast.error(
          "Failed to Register, make sure to enter the details correctly"
        );
      }
    } catch (e) {
      if (e.status === 400) {
        toast.error("That username is already taken");
      }
      console.log(e);
    }
  };

  return (
    <form method="POST" onSubmit={handleSubmit}>
      <h3>Register Here</h3>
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
      <button type="submit">Register</button>
    </form>
  );
}

export default Register;
