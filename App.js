// App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./Components/Dashboard/Dashboard";
import Home from "./Components/Dashboard/Home";
import NavBar from "./Components/Dashboard/NavBar";
import Menu from './Components/Dashboard/Menu';
import AboutUs from "./Components/Dashboard/AboutUs";
import Login from "./Components/Login/Login";
import Register from './Components/Login/Register';
import ShowData from "./Components/Dashboard/ShowData";
import Booking from './Components/Booking/Booking'
import IndividualOffice from "./Components/Dashboard/IndividualOffice";
import { UserContext } from "./Components/Dashboard/UserContext";
import { useState } from "react";
import UpdateUserData from "./Components/Login/UpdateUserData";
import ShowDetails from './Components/Dashboard/ShowDetails'



function App() {
  const [userType, setUserType] = useState("");

  return (
    <UserContext.Provider value={{ userType, setUserType}}>
    <Router>
      <NavBar />
      <Routes>
        <Route path="/IndividualOffice" element={<IndividualOffice/>}/>
        <Route path="/" element={<Dashboard />} />
        <Route path="/UpdateUserData" element={<UpdateUserData/>}/>
        <Route path="/Home" element={<Home />} />
        <Route path="/AboutUs" element={<AboutUs />} />
        <Route path="/Menu" element={<Menu />} />
       <Route path="/Login" element={<Login />} />
        <Route path="/Register" element={<Register />}/>
        <Route path="/ShowData" element={<ShowData/>}/>
        <Route path="/ShowDetails" element={<ShowDetails/>}/>
        <Route path="/HourlyBookingsServlet" element={<Booking />}/>
        


      </Routes>
    </Router>
    </UserContext.Provider>
  );
}

export default App;