import React from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function PropertyDetail({ properties }) {
  const { id } = useParams();
  const nav = useNavigate();
  const property = properties.find((p) => p.id === id);

  if (!property) {
    return (
      <div className="page detail">
        <h2>Property not found</h2>
        <button onClick={() => nav(-1)}>Go back</button>
      </div>
    );
  }

  return (
    <div className="page detail">
      <button className="back" onClick={() => nav(-1)}>← Back</button>
      <h1>{property.title}</h1>
      <p className="meta">{property.city} • {property.type} • {property.area}</p>
      <div className="detail-grid">
        <div className="images">
          {property.images.map((src, i) => (
            <img key={i} src={src} alt={`${property.title} ${i}`} />
          ))}
        </div>
        <div className="info">
          <p className="price">₹{property.price.toLocaleString()}</p>
          <p><strong>Bedrooms:</strong> {property.bedrooms} • <strong>Bathrooms:</strong> {property.bathrooms}</p>
          <p className="desc">{property.description}</p>

          <div className="contact">
            <h4>Contact Owner</h4>
            <p><strong>{property.owner}</strong></p>
            <p>{property.contact}</p>
            <button onClick={() => alert("Contact owner: " + property.contact)}>Contact Now</button>
          </div>
        </div>
      </div>
    </div>
  );
}
