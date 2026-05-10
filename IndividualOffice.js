import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function IndividualOffice() {
  const [places, setPlaces] = useState([]);
  const [error, setError] = useState("");
  const [type, setType] = useState("hourly");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPlaces = async () => {
      try {
        const res = await fetch(
          "http://localhost:8081/demo_war_exploded/ProcessDataServlet",
          { cache: "no-store" }
        );

        const data = await res.json();
        console.log("API DATA:", data);

        setPlaces(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error(err);
        setError("Failed to connect to server");
      }
    };

    fetchPlaces();
  }, []);

  if (error) return <h2>{error}</h2>;

  return (
    <div style={styles.container}>
      <h3>Coworking Single Seat</h3>

      {/* Toggle buttons */}
      <div style={styles.toggleBox}>
        <button
          onClick={() => setType("hourly")}
          style={{
            ...styles.button,
            backgroundColor: type === "hourly" ? "#add8e6" : "#fff",
          }}
        >
          Hourly
        </button>

        <button
          onClick={() => setType("monthly")}
          style={{
            ...styles.button,
            backgroundColor: type === "monthly" ? "#add8e6" : "#fff",
          }}
        >
          Monthly
        </button>
      </div>

      {/* Cards */}
      <div style={styles.cardContainer}>
        {places.length === 0 ? (
          <p>No places found</p>
        ) : (
          places.map((p) => (
            <div key={p.id} style={styles.card}>
              
              {/* Image */}
              <img
                src={`http://localhost:8081/demo_war_exploded/${p.image}`}
                alt={p.place}
                width="150"
                style={{ borderRadius: "8px" }}
              />

              <h4>{p.place}</h4>

              <p style={styles.price}>
                {type === "hourly"
                  ? `₹${p.hourlyPrice} / hr`
                  : `₹${p.monthlyPrice} / mo`}
              </p>

              <button
                style={styles.detailBtn}
                onClick={() => {
                  navigate("/ShowDetails", {   // this is JavaScript object---> showdetails.js
                    state: {
                      place: p.place,
                      price:type==="hourly"?p.hourlyPrice:p.monthlyPrice,
                      duration: type,
                      count: 1,
                      description: p.description,
                    },
                  });
                }}
              >
                See Details
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

/* Styles */
const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "30px",
    padding: "20px",
  },
  toggleBox: {
    display: "flex",
    gap: "10px",
  },
  button: {
    padding: "8px 16px",
    cursor: "pointer",
    border: "1px solid gray",
    borderRadius: "6px",
  },
  cardContainer: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  card: {
    border: "1px solid #ccc",
    padding: "15px",
    borderRadius: "10px",
    textAlign: "center",
    width: "180px",
  },
  price: {
    fontWeight: "bold",
    color: "red",
  },
  detailBtn: {
    backgroundColor: "lightgreen",
    padding: "6px 12px",
    border: "none",
    cursor: "pointer",
    marginTop: "8px",
    borderRadius: "5px",
  },
};

export default IndividualOffice;