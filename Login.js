import React, { useState, useContext } from 'react';
import axios from 'axios';
import { Link, useNavigate, useLocation } from "react-router-dom";
import { UserContext } from '../Dashboard/UserContext';

function Login() {

  const [message, setMessage] = useState("");
  const [useremail, setMail] = useState("");
  const [userpassword, setPassword] = useState("");

  const navigate = useNavigate();
  const location = useLocation();
  const { setUserType } = useContext(UserContext);

  // ✅ Safe booking data
  const bookingData =
    location.state ||
    JSON.parse(localStorage.getItem("bookingData")) || {};

  // ✅ Password validation
  const validatePassword = (password) => {
    const regex = /^(?=.*[A-Za-z])(?=.*\d).{6,}$/;
    return regex.test(password);
  };

  const handleLogin = async () => {

    // ✅ basic validation
    if (!useremail || !userpassword) {
      setMessage(<h2 style={{ color: 'red' }}>Enter Email & Password</h2>);
      return;
    }

    if (!validatePassword(userpassword)) {
      setMessage(<h2 style={{ color: 'red' }}>
        Password must contain letter, number & be 6+ chars
      </h2>);
      return;
    }

    try {
      const res = await axios.post(
        'http://localhost:8081/demo_war_exploded/LoginServlet',
        {
          email: useremail,
          password: userpassword
        }
      );

      console.log("Response:", res.data);

      const msg = res.data.status;
      

      // ❌ LOGIN FAILURE
      if (res.data === "LOGIN_FAILURE") {
        setMessage(<h2 style={{ color: 'red' }}>Invalid Credentials</h2>);
        return;
      }

      // ❌ NO INPUT
      if (res.data === "NO_INPUT") {
        setMessage(<h2 style={{ color: 'red' }}>Enter Data</h2>);
        return;
      }

      // ❌ ACCOUNT NOT EXISTS
      if (res.data === "ACCOUNT_DONT_EXITS") {
        setMessage(<h2 style={{ color: 'red' }}>Account does not exist</h2>);
        return;
      }

      // ✅ SUCCESS
      if (res.data === "LOGIN_SUCCESS") {
        alert("Login SucessFully..")
        setMessage(<h2 style={{ color: 'green' }}>{msg}</h2>);


        // ✅ store user once
        const userObj = {
          email: res.data.Email,
          userType: res.data.userType,
          isLoggedIn: true
        };
       
        localStorage.setItem("user", JSON.stringify(userObj));

        // ✅ update context
        setUserType(res.data.userType);

        

        alert("Login Successfully");

        // ✅ correct booking check
        const hasBooking =
          bookingData && Object.keys(bookingData).length > 0;
        console.log(bookingData)

        if (hasBooking) {
          navigate("//HourlyBookingsServlet", { state: bookingData });
        } else {
          navigate("/");
        }
      }

    } catch (error) {
      console.error(error);
      setMessage(<h2 style={{ color: 'red' }}>Server Error</h2>);
    }
  };

  return (
    <div>

      <h3>Message: {message}</h3>

      <input
        type="email"
        placeholder="Email"
        value={useremail}
        onChange={(e) => setMail(e.target.value)}
      />
      <br />

      <input
        type="password"   // ✅ fixed
        placeholder="Password"
        value={userpassword}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br />

      <button onClick={handleLogin}>Login</button>

      <button onClick={() => navigate("/ShowData")}>
        Back to Home
      </button>

      <br />

      <Link to="/Register">Don't have account?</Link>

    </div>
  );
}

export default Login;