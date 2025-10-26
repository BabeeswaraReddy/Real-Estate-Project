import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function uid() {
  return "p" + Math.random().toString(36).slice(2, 9);
}

export default function AddProperty({ addProperty }) {
  const [form, setForm] = useState({
    title: "",
    city: "",
    price: "",
    type: "Apartment",
    bedrooms: 1,
    bathrooms: 1,
    area: "",
    description: "",
    images: "",
    owner: "",
    contact: ""
  });

  const nav = useNavigate();

  function onChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function onSubmit(e) {
    e.preventDefault();
    const newProp = {
      ...form,
      id: uid(),
      price: Number(form.price) || 0,
      bedrooms: Number(form.bedrooms),
      bathrooms: Number(form.bathrooms),
      images: form.images
        ? form.images.split(",").map((s) => s.trim())
        : ["https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=60"]
    };
    addProperty(newProp);
    nav("/");
  }

  return (
    <div className="page add">
      <h2>Add New Property (Demo)</h2>
      <form className="form" onSubmit={onSubmit}>
        <label>Title <input name="title" value={form.title} onChange={onChange} required /></label>
        <label>City <input name="city" value={form.city} onChange={onChange} required /></label>
        <label>Type
          <select name="type" value={form.type} onChange={onChange}>
            <option>Apartment</option>
            <option>House</option>
            <option>Studio</option>
            <option>Villa</option>
          </select>
        </label>
        <label>Price (₹) <input name="price" type="number" value={form.price} onChange={onChange} required /></label>
        <label>Bedrooms <input name="bedrooms" type="number" value={form.bedrooms} onChange={onChange} /></label>
        <label>Bathrooms <input name="bathrooms" type="number" value={form.bathrooms} onChange={onChange} /></label>
        <label>Area <input name="area" value={form.area} onChange={onChange} /></label>
        <label>Images (comma separated URLs) <input name="images" value={form.images} onChange={onChange} /></label>
        <label>Owner Name <input name="owner" value={form.owner} onChange={onChange} /></label>
        <label>Contact <input name="contact" value={form.contact} onChange={onChange} /></label>
        <label>Description <textarea name="description" value={form.description} onChange={onChange}></textarea></label>
        <div className="form-actions">
          <button type="submit">Add Property</button>
          <button type="button" onClick={() => nav(-1)}>Cancel</button>
        </div>
      </form>
    </div>
  );
}
