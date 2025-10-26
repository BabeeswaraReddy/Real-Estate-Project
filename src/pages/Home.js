import React, { useMemo, useState } from "react";
import PropertyCard from "../shared/PropertyCard";

export default function Home({ properties }) {
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("All");
  const [type, setType] = useState("All");
  const [maxPrice, setMaxPrice] = useState("");

  const cities = useMemo(() => ["All", ...new Set(properties.map((p) => p.city))], [properties]);
  const types = useMemo(() => ["All", ...new Set(properties.map((p) => p.type))], [properties]);

  const filtered = properties.filter((p) => {
    if (city !== "All" && p.city !== city) return false;
    if (type !== "All" && p.type !== type) return false;
    if (maxPrice && p.price > Number(maxPrice)) return false;
    if (search && !p.title.toLowerCase().includes(search.toLowerCase()) && !p.description.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="page home">
      <section className="hero">
        <h1>Find your dream property</h1>
        <p>Browse, view and shortlist — RealEstateHub.</p>
      </section>

      <section className="filters">
        <input
          placeholder="Search by title or description..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={city} onChange={(e) => setCity(e.target.value)}>
          {cities.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <select value={type} onChange={(e) => setType(e.target.value)}>
          {types.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
        <input
          type="number"
          placeholder="Max price (₹)"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />
      </section>

      <section className="listings">
        {filtered.length === 0 ? (
          <div className="empty">No properties match your filters.</div>
        ) : (
          filtered.map((p) => <PropertyCard key={p.id} property={p} />)
        )}
      </section>
    </div>
  );
}
