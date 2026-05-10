import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();
  const [useremail, setEmail] = useState("");
  const [userpassword, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [userType, setUserType] = useState("");

  const handleSignup = () => {

    if (!useremail || !userpassword || !userType) {
      setMessage("Please fill all fields");
      return;
    }

    const userData = {
      email: useremail,
      password: userpassword,
      userType: userType
    };

    axios.post('http://localhost:8081/demo_war_exploded/SignUpServlet', userData)
      .then(res => {
        const msg = res.data;

        if (msg === "SIGNUP_SUCCESS") {
          setMessage("Signup successful");
          navigate("/Login");
        } 
        else if (msg === "SIGNUP_FAILURE") {
          setMessage("Server error occurred");
        } 
        else if (msg === "ACCOUNT_ALREADY_EXISTS") {
          setMessage("Account already exists");
        }
      })
      .catch(() => {
        setMessage("Something went wrong");
      });
  };

  return (
    <div>
      <h1>SignUp</h1>

      <input type="email"
        onChange={e => setEmail(e.target.value)}
        placeholder="Enter email"
      />

      <br />

      <input type="password"
        onChange={e => setPassword(e.target.value)}
        placeholder="Enter password"
      />

      <br />

      <select onChange={e => setUserType(e.target.value)}>
        <option value="">Select Member Type</option>
        <option value="student">Student</option>
        <option value="employee">Employee</option>
      </select>

      <br />

      <button onClick={handleSignup}>SignUp</button>
      <button onClick={() => navigate("/Login")}>Login</button>

      <button onClick={() => 
        navigate("/UpdateUserData")
      }>
        Update Password
      </button>

      <p>{message}</p>
    </div>
  );
}

export default Register