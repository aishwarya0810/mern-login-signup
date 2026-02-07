import { useState } from "react";
import { ToastContainer} from 'react-toastify';
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [loginInfo, setLoginInfo] = useState({
    email: "",
    password: "",
  })
  
  const navigate = useNavigate();
  const handleChange = (e) => {
    const { name, value} = e.target;
    console.log(name, value);
    const copyLoginInfo = {...loginInfo};
    copyLoginInfo[name] = value;
    setLoginInfo(copyLoginInfo);
  }

  async function handleLogin(e) {
    e.preventDefault();   // page reload stop
    const { email, password} = loginInfo;
    if (!loginInfo.email || !loginInfo.password) {
      return handleError('email and password are required');
    }
    try{
        const url = "http://localhost:8080/auth/login";
        const response = await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": 'application/json'
          },
          body: JSON.stringify(loginInfo)
        });

        const data = await response.json();
        const {success, message, jwtToken, error} = data;
        if(success){
            handleSuccess(message);
            localStorage.setItem('jwtToken', jwtToken);
            localStorage.setItem('loggedInUser', email);
            setTimeout(() => {
                navigate('./dashboard');
            }, 1000)
        }else if(error){
          const details = error?. details[0].message;
          handleError(details);
        }else if(!success){
          handleError(message);
        }
        console.log(data);
    }
    catch (error){
        handleError(error);
    }
    // console.log("Email:", email);
    // console.log("Password:", password);
  }

  return (
    <div className="container">
      <h2>Login</h2>

      <form onSubmit={handleLogin}>

        <div>
          <label htmlfor='email'>Email</label>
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
          <label htmlfor='password'>Password</label>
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
        <span>Doesn't have an account? <a href="/signup">Signup</a></span>
      </form>
      <ToastContainer />
    </div>
  );
}
