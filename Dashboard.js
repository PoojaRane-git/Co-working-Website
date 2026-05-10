// Dashboard.js
import React from "react";
import './dashbaord.css';
import office from "../../assets/office.jpg";
import IndividualOffice from './IndividualOffice'
import { useNavigate } from "react-router-dom";
function Dashboard() {
const navigate=useNavigate();

  return (
    <div style={{
        backgroundImage: `url(${office})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        height: "100vh"
      }}
> 
      <h1 style={{textAlign:"center",color:'white'}}>WorkSpace</h1>
      <div className="dashbaord">
<button className="btn" onClick={()=>navigate("/IndividualOffice")}>Offices for Individuals</button>
<button className="btn">Meeting Rooms</button>
<button className="btn">Dedicated Desks</button>
      </div>
    </div>
  );

}

export default Dashboard;