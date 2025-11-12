import React from "react";
import "./Perfume.css";
import { useNavigate } from "react-router-dom";

export default function Perfume({ perfs = [] }) {
  const navigate = useNavigate();

  const handleAddToCart = (product) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existing = cart.find((item) => item.title === product.title);
    if (existing) existing.quantity += 1;
    else cart.push({ ...product, quantity: 1 });
    localStorage.setItem("cart", JSON.stringify(cart));
    navigate("/cart");
  };

  if (!perfs.length)
    return <h3 className="text-center text-white mt-5">No perfumes found.</h3>;

  return (
    <section className="per-sec" id="perfume">
      <h2 className="text-center fw-bold mt-3">Perfumes</h2>
      <div className="row">
        {perfs.map((p, index) => (
          <div key={index} className="col-12 col-sm-6 col-md-4 col-lg-3">
             <div className="perfume-card text-center px-3 py-3">
            <img src={p.image} alt={p.title} />
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <h5>${p.price}</h5>
            <button className="add-to-cart" onClick={() => handleAddToCart(p)}>
              Add to cart
            </button>
          </div>
          </div>
        ))}
      </div>
    </section>
  );
}
