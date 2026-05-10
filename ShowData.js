
import React, { useState, useEffect } from "react"; 
import './showData.css';
import { useNavigate } from "react-router-dom";

function ShowData() { 
  const [places, setPlaces] = useState([]);
  const [type,setType]=useState("monthly");
  const [error, setError] = useState(null);
  const [place,setPlace]=useState("");
  const [selectedPlace,setDetails]=useState([]);
  const navigate = useNavigate();
 
  const handleBooking=(p)=>{
    let data;
    if(type==="monthly"){
      data={
        place:p.place,
        price:p.monthly_price,
         duration:type

      }
    }
    else{
      data={
        place:p.place,
        price:p.hourly_price,
        duration:type
      }
    }
     console.log(data)
       // navigation.navigate('Details', { itemId: 86, otherParam: 'anything' });
      navigate("/Booking",
        {state : {selectedPlace:data} 
      })

  }
    
  //note 
//   navigate() → sends data via state
// useLocation() → receives that data
  useEffect(() => {
    fetch("http://localhost:8080/curdserver/Processdata")
      .then((res) => res.json())
      .then((json) => {
        if (json.status === "success") {
          setPlaces(json.data);
        } else {
          setError(json.message);
        }
      })
      .catch((err) => setError("Failed to connect to server"));
  }, []);

  if (error) return <h2>Error: {error}</h2>;

  return (
    <div>
    <div className="placeInfo">




</div>
      <div id="cards">
  {places
    .filter((p) => place === "" || p.place === place)
    .map((p) => (
      <div className="card" key={p.id}>
        <img src={p.image} alt={p.place} width="200" />
        <h3>{p.place}</h3>
        <p>Price: ₹
          {type==="monthly" ? p.monthly_price:p.hourly_price}
          {type === "hourly" ? " /hour" : " /month"}
            
        </p>
        <button onClick={()=>handleBooking(p)}>Book</button>
      </div>
    ))}
</div>
    </div>
  );
}

export default ShowData;