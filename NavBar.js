import React from "react";
import Logo from "../../assets/img.avif";
import { useNavigate } from "react-router-dom";
import '../Dashboard/Navbar.css';

function NavBar(){
const navigate =useNavigate();

const logout=()=>{
  localStorage.clear()
  navigate("/")
  alert("Logout")
}
    return(
        <div className="navbar">
          <div className="left-side">
          <img id="img"src={Logo} alt="Website logo" />
          </div>
          <div className="right-side">
            <button id="login" onClick={()=>navigate("/Login")}>Login</button>
            <button id="signup" onClick={()=>navigate("/Register")}>Sign up</button>
          
            <button onClick={logout}>logOut</button>
          </div>
        </div>
    )
}

export default NavBar;