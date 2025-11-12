import React from "react";
import "./Watch.css";
import { useNavigate } from "react-router-dom";

export default function Watch({ watchs = [] }) {
  const navigate = useNavigate();

  const handleAddToCart = (product) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existing = cart.find((item) => item.title === product.title);
    if (existing) existing.quantity += 1;
    else cart.push({ ...product, quantity: 1 });
    localStorage.setItem("cart", JSON.stringify(cart));
    navigate("/cart");
  };

  if (!watchs.length)
    return <h3 className="text-center text-white mt-5">No watches found.</h3>;

  return (
    <section className="watch-sec" id="watch">
      <h2 className="mt-3">Watches</h2>
      <div className="row">
        {watchs.map((w, index) => (
          <div key={index}className="col-12 col-sm-6 col-md-4 col-lg-3">
                <div className="watch-card text-center px-3 py-3">
            <img src={w.image} alt={w.title} />
            <h3>{w.title}</h3>
            <p>{w.description}</p>
            <h5 className="text-success">${w.price}</h5>
            <button className="add-to-cart" onClick={() => handleAddToCart(w)}>
              Add to cart
            </button>
          </div>
          </div>
        ))}
      </div>
    </section>
  );
}
// import React from "react";
// import "./Watch.css";
// import { useNavigate } from "react-router-dom";

// export default function Watch({ watchs = [] }) {
//   const navigate = useNavigate();

//   const handleAddToCart = (product) => {
//     let cart = JSON.parse(localStorage.getItem("cart")) || [];
//     const existing = cart.find((item) => item.title === product.title);
//     if (existing) existing.quantity += 1;
//     else cart.push({ ...product, quantity: 1 });
//     localStorage.setItem("cart", JSON.stringify(cart));
//     navigate("/cart");
//   };

//   if (!watchs.length)
//     return <h3 className="text-center text-white mt-5">No watches found.</h3>;

//   return (
//     <section className="watch-sec" id="watch">
//        <h2>Watches</h2>
   
       
//         <div className="row g-4">
//           {watchs.map((w, index) => (
//             <div key={index} className="col-12 col-sm-6 col-md-4 col-lg-3">
//               <div className="watch-card text-center px-3 py-4">
//                 <img src={w.image} alt={w.title} />
//                 <h3 >{w.title}</h3>
//                 <p>{w.description}</p>
//                 <h5>${w.price}</h5>
//                 <button
//                  className="add-to-cart"
//                   onClick={() => handleAddToCart(w)}
//                 >
//                   Add to cart
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
   
//     </section>
//   );
// }
