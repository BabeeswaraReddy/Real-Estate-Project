import React from "react";
import { useNavigate } from "react-router-dom";

export default function PropertyCard({ property }) {
  const nav = useNavigate();
  return (
    <div className="card" onClick={() => nav(`/property/${property.id}`)}>
      <div className="card-image">
        <img src={property.images[0]} alt={property.title} />
      </div>
      <div className="card-body">
        <h3>{property.title}</h3>
        <p className="meta">{property.city} • {property.type} • {property.area}</p>
        <p className="price">₹{property.price.toLocaleString()}</p>
        <p className="owner">Owner: {property.owner}</p>
      </div>
    </div>
  );
}
