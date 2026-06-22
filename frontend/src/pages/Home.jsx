import Navbar from "../components/Navbar";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
function Home() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    navigate(`/jobs?search=${search}`);
  };
  return (
    <>
      <Navbar />

      <div
        style={{
          textAlign: "center",
          padding: "80px 20px",
          background: "#454648",
          minHeight: "90vh",
        }}
      >
        <h1 style={{ fontSize: "50px" }}>
          Land the Role. Own your Future!!
        </h1>

        <p
          style={{
            fontSize: "20px",
            color: "gray",
            marginBottom: "30px",
          }}
        >
          Discover thousands of opportunities from top companies.
        </p>

        <input
          type="text"
          placeholder="Search jobs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "12px",
            width: "300px",
            borderRadius: "8px",
            border: "1px solid #ccc",
          }}
        />

        <button
          onClick={handleSearch}
          style={{
            padding: "12px 20px",
            marginLeft: "10px",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Search
        </button>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "20px",
            marginTop: "60px",
            flexWrap: "wrap",
          }}
        >
          <div style={cardStyle}>
            <h3>1000+</h3>
            <p>Jobs Available</p>
          </div>

          <div style={cardStyle}>
            <h3>500+</h3>
            <p>Companies</p>
          </div>

          <div style={cardStyle}>
            <h3>10K+</h3>
            <p>Applicants</p>
          </div>
        </div>
      </div>
    </>
  );
}

const cardStyle = {
  background: "white",
  padding: "20px",
  borderRadius: "12px",
  width: "200px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
};

export default Home;