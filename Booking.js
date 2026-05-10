import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

function Booking() {

  const navigate = useNavigate();
  const location = useLocation();

  const data = location.state || {};

  const { place, price, duration, count = 1 } = data;

  const [fromTime, setFromTime] = useState("");
  const [toTime, setToTime] = useState("");
  const [userName, setuserName] = useState("");
  const [PhoneNum, setPhoneNum] = useState("");
  const [userEmail, setuserEmail] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [Amount, setAmount] = useState(0);

  const today = new Date().toISOString().split("T")[0];

  const user = JSON.parse(localStorage.getItem("user")) || {};
  const storedUserType = user.userType;

  const pricePerHour = Number(price);

  // No data protection
  if (!place) {
    return <p>No data found</p>;
  }

  // MONTHLY BOOKING DATA
  const userMonthlyBookingData = {
    name: userName,
    phone: PhoneNum,
    email: userEmail,
    startDate: startDate,
    endDate: endDate,
    place: place,
    count: count,
    amount: Amount
  };

  // HOURLY BOOKING DATA
  const userHourlyBookingData = {
    name: userName,
    phone: PhoneNum,
    email: userEmail,
    fromTime: fromTime,
    toTime: toTime,
    selectedDate: selectedDate,
    place: place,
    count: count,
    amount: Amount
  };

  // CALCULATE COST
  const calCostPerHour = () => {

    if (!fromTime || !toTime) {
      alert("Select time properly");
      return 0;
    }

    const [h1, m1] = fromTime.split(":").map(Number);
    const [h2, m2] = toTime.split(":").map(Number);

    const fromMinutes = h1 * 60 + m1;
    const toMinutes = h2 * 60 + m2;

    const diffMinutes = toMinutes - fromMinutes;

    const totalHours = diffMinutes / 60;

    if (totalHours < 1) {
      alert("Minimum booking is 1 hour");
      return 0;
    }

    let finalAmount = pricePerHour * totalHours;

    // Student Discount
    if (storedUserType === "student") {
      finalAmount = finalAmount * 0.8;
    }

    setAmount(finalAmount);

    return finalAmount;
  };

  // HANDLE PAYMENT
  const handlePayment = () => {

    let finalAmount = 0;

    // HOURLY
    if (duration === "hourly") {

      finalAmount = calCostPerHour();

      if (!finalAmount || finalAmount <= 0) {
        return;
      }

      axios.post(
        "http://localhost:8081/demo_war_exploded/HourlyBookingsServlet",
        userHourlyBookingData
      )
      .then((response) => {

        if (response.data === "SEAT_BOOKED") {
          alert("Your seat is booked.");
        }

        else if (response.data === "NO_AVAILBALE_SEATS") {
          alert("NO AVAILABLE SEATS");
        }

      })
      .catch((error) => {
        console.log(error);
      });

    }

    else {

      let monthlyAmount = pricePerHour;

      if (storedUserType === "student") {
        monthlyAmount = monthlyAmount * 0.8;
      }

      setAmount(monthlyAmount);

      axios.post(
        "http://localhost:8081/demo_war_exploded/MonthlyBookingsServlet",
        {
          ...userMonthlyBookingData,
          amount: monthlyAmount
        }
      )
      .then((response) => {

        if (response.data === "SEAT_BOOKED") {
          alert("Your seat is booked.");
        }

        else if (response.data === "NO_AVAILBALE_SEATS") {
          alert("NO AVAILABLE SEATS");
        }

      })
      .catch((error) => {
        console.log(error);
      });

    }

  };

  // MONTHLY UI
  if (duration === "monthly") {

    return (
      <div>

        <h2>Monthly Booking</h2>

        FullName:
        <input
          value={userName}
          onChange={(e) => setuserName(e.target.value)}
          type="text"
        />

        <br /><br />

        Phone Number:
        <input
          value={PhoneNum}
          onChange={(e) => setPhoneNum(e.target.value)}
          type="number"
        />

        <br /><br />

        Email:
        <input
          value={userEmail}
          onChange={(e) => setuserEmail(e.target.value)}
          type="email"
        />

        <br /><br />

        From Date:
        <input
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          type="date"
          min={today}
        />

        <br /><br />

        To Date:
        <input
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          type="date"
          min={today}
        />

        <br /><br />

        <button
          style={{ backgroundColor: "lightgreen" }}
          onClick={handlePayment}
        >
          Pay & Confirm Booking
        </button>

        <br /><br />

        <h3>Total Amount: {Amount} Rs</h3>

        <button
          style={{ backgroundColor: "red" }}
          onClick={() => navigate("/IndividualOffice")}
        >
          Cancel
        </button>

      </div>
    );
  }

  // HOURLY UI
  return (
    <div>

      <h2>Booking System</h2>

      {storedUserType === "student" && (
        <p style={{ color: "green" }}>
          Student Discount Applied 🎓
        </p>
      )}

      {storedUserType === "employee" && (
        <p>Premium workspace access 💼</p>
      )}

      <div className="userInfo">

        FullName:
        <input
          value={userName}
          onChange={(e) => setuserName(e.target.value)}
          type="text"
        />

        <br /><br />

        Phone Number:
        <input
          value={PhoneNum}
          onChange={(e) => setPhoneNum(e.target.value)}
          type="number"
        />

        <br /><br />

        Email:
        <input
          value={userEmail}
          onChange={(e) => setuserEmail(e.target.value)}
          type="email"
        />

        <br /><br />

        Date:
        <input
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          type="date"
          min={today}
        />

        <br /><br />

        From Time:
        <input
          type="time"
          value={fromTime}
          onChange={(e) => setFromTime(e.target.value)}
        />

        <br /><br />

        To Time:
        <input
          type="time"
          value={toTime}
          onChange={(e) => setToTime(e.target.value)}
        />

        <br /><br />

        <button
          style={{ backgroundColor: "lightgreen" }}
          onClick={handlePayment}
        >
          Pay & Confirm Booking
        </button>

        <br /><br />

        <h3>
          Total Amount: {Number(Amount).toFixed(2)} Rs
        </h3>

        <button
          style={{ backgroundColor: "red" }}
          onClick={() => navigate("/IndividualOffice")}
        >
          Cancel
        </button>

      </div>

    </div>
  );
}

export default Booking;