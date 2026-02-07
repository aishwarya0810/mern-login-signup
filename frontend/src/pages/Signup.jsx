import { useState } from "react";
import { ToastContainer} from 'react-toastify';
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [signupInfo, setSignupInfo] = useState({
    name: "",
    email: "",
    password: "",
  })
  
  const navigate = useNavigate();
  const handleChange = (e) => {
    const { name, value} = e.target;
    console.log(name, value);
    const copySignupInfo = {...signupInfo};
    copySignupInfo[name] = value;
    setSignupInfo(copySignupInfo);
  }
 
  async function handleSignup(e) {
    e.preventDefault();   // page reload stop
    const {name, email, password} = signupInfo;
    if (!signupInfo.name || !signupInfo.email || !signupInfo.password) {
      return handleError('name, email, and password are required');
    }
    try{
        const url = "http://localhost:8080/auth/signup";
        const response = await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": 'application/json'
          },
          body: JSON.stringify(signupInfo)
        });

        const data = await response.json();
        const {success, message, error} = data;
        if(success){
            handleSuccess(message);
            setTimeout(() => {
                navigate('./login');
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
      <h2>Signup</h2>

      <form onSubmit={handleSignup}>
        <div>
          <label htmlfor='name'>Name</label>
        <input
          type="text"
          name="name"
          autoFocus
          placeholder="Enter Name"
            value={signupInfo.name}
          onChange={handleChange}
          required
        />
        </div>

        <br /><br />

        <div>
          <label htmlfor='email'>Email</label>
        <input
          type="text"
          name="email"
          placeholder="Enter Email"
          value={signupInfo.email}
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
          value={signupInfo.password}
          onChange={handleChange}
          required
        />
        </div>
        
        <button type="submit">Signup</button>
        <span>Already have an account? <a href="/login">Login</a></span>
      </form>
      <ToastContainer />
    </div>
  );
}

/*import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";

export default function Signup() {

  const [signupInfo, setSignupInfo] = useState({
    name: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleError = (msg) => {
    toast.error(msg);
  };

  const handleSuccess = (msg) => {
    toast.success(msg);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSignupInfo({ ...signupInfo, [name]: value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    const { name, email, password } = signupInfo;

    if (!name || !email || !password) {
      return handleError("All fields are required");
    }

    try {
      const response = await fetch(
        "http://localhost:8080/auth/signup",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(signupInfo)
        }
      );

      const data = await response.json();

      if (data.success) {
        handleSuccess(data.message);
        setTimeout(() => {
          navigate("/login");
        }, 1000);
      } else {
        handleError(data.message);
      }

    } catch (error) {
      handleError("Server error");
    }
  };

  return (
    <div className="container">

      <h2>Signup</h2>

      <form onSubmit={handleSignup}>

        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={signupInfo.name}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={signupInfo.email}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={signupInfo.password}
          onChange={handleChange}
        />

        <br /><br />

        <button type="submit">Signup</button>

        <p>
          Already have account? <a href="/login">Login</a>
        </p>

      </form>

      <ToastContainer />

    </div>
  );
}
*/
