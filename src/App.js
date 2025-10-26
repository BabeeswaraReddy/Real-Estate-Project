import React, { useEffect, useState } from "react";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import Home from "./pages/Home";
import PropertyDetail from "./pages/PropertyDetail";
import AddProperty from "./pages/AddProperty";
import Login from "./pages/Login";
import { getInitialProperties } from "./data/properties";

function App() {
  const [properties, setProperties] = useState(() => {
    const saved = localStorage.getItem("properties_v1");
    return saved ? JSON.parse(saved) : getInitialProperties();
  });

  useEffect(() => {
    localStorage.setItem("properties_v1", JSON.stringify(properties));
  }, [properties]);

  const addProperty = (prop) => {
    setProperties((p) => [prop, ...p]);
  };

  const navigate = useNavigate();

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand" onClick={() => navigate("/")}>
          RealEstateHub
        </div>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/add">Add Property</Link>
          <Link to="/login">Login</Link>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home properties={properties} />} />
          <Route
            path="/property/:id"
            element={<PropertyDetail properties={properties} />}
          />
          <Route path="/add" element={<AddProperty addProperty={addProperty} />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </main>

      <footer className="footer">
        © {new Date().getFullYear()} RealEstateHub — Babeeswara Reddy Irala
      </footer>
    </div>
  );
}

export default App;
