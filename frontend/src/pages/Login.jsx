import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";

export default function Login() {
  const [loginInfo, setLoginInfo] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  // ✅ missing functions (MAIN FIX)
  const handleError = (msg) => {
    toast.error(msg);
  };

  const handleSuccess = (msg) => {
    toast.success(msg);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const copyLoginInfo = { ...loginInfo };
    copyLoginInfo[name] = value;
    setLoginInfo(copyLoginInfo);
  };

  async function handleLogin(e) {
    e.preventDefault();

    const { email, password } = loginInfo;

    if (!email || !password) {
      return handleError("Email and password are required");
    }

    try {
      const url = "http://localhost:8080/auth/login";
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(loginInfo),
      });

      const data = await response.json();
      const { success, message, jwtToken } = data;

      if (success) {
        handleSuccess(message);
        localStorage.setItem("jwtToken", jwtToken);
        localStorage.setItem("loggedInUser", email);
        setTimeout(() => {
          navigate("/dashboard");
        }, 1000);
      } else {
        handleError(message || "Login failed");
      }
    } catch (error) {
      handleError("Server error");
    }
  }

  return (
    <div className="container">
      <h2>Login</h2>

      <form onSubmit={handleLogin}>
        <div>
          <label htmlFor="email">Email</label>
          <input
            type="text"
            name="email"
            placeholder="Enter Email"
            value={loginInfo.email}
            onChange={handleChange}
            required
          />
        </div>

        <br /><br />

        <div>
          <label htmlFor="password">Password</label>
          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={loginInfo.password}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit">Login</button>
        <span>
          Doesn't have an account? <a href="/signup">Signup</a>
        </span>
      </form>

      <ToastContainer />
    </div>
  );
}
