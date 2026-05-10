import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function ShowDetails() {
  const location = useLocation();
  const navigate=useNavigate();
  const datafromIndivisual = location.state;
  const { place, price, duration,description } = datafromIndivisual || {};
console.log(datafromIndivisual)
  const handleBooking = (p) => {
    const data ={
      place:place,
      price:price,
      duration:duration
    }
    localStorage.setItem("selectedPlace", JSON.stringify(data));
    
    
    const user = JSON.parse(localStorage.getItem("user"));
    if (user?.IsLoggedIn === "LOGIN_SUCCESS") {
     navigate("/Booking", { state: datafromIndivisual });
         
    } else {
      navigate("/Login", { state: datafromIndivisual });
    }
  };

  return (
    <div>
      <h2>Place Details</h2>

      <p><b>Place:</b> {place}</p>
      <p><b>Duration:</b> {duration}</p>

      <p><b>Price:</b> ₹{price}</p>
      
      <p>description :{description}</p>
      <button onClick={handleBooking}>Book</button>
    </div>
  );
}

export default ShowDetails;