import React, { useEffect, useState } from "react";
import { getProductByIdApi } from "../api/productApi";
import { useParams, useNavigate } from "react-router-dom";
import Header from "./Header";
import { useCart } from "../context/CartContext"; 
import "../styles/productDetails.css";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    getProductByIdApi(id)
      .then((res) => setProduct(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!product) return <h2 className="loading-text">Loading...</h2>;

  return (
    <div>
      <Header />

      <div className="product-details-container">

        {/* IMAGE */}
        <div className="product-image-section">
          <img
            src={
              product.image
                ? `data:image/jpeg;base64,${product.image}`
                : "https://via.placeholder.com/400"
            }
            alt="product"
            className="product-image"
          />
        </div>

        {/* DETAILS */}
        <div className="product-info-section">
          <h2 className="pd-title">{product.name}</h2>
          <h3 className="pd-price">₹ {product.price}</h3>

          <p className="pd-desc">
            {product.description || "No description available for this product."}
          </p>

          {/* ADD TO CART */}
          <button className="btn-add-cart" onClick={() => addToCart(product)}>
            Add to Cart 🛒
          </button>
<button
  className="buy-now-btn"
  onClick={() =>
    navigate(`/payment`, {
      state: {
        product,
        orderData: {
          customerId: localStorage.getItem("userId"),
          productId: product.id,
          quantity: 1,
          price: product.price,
        }
      }
    })
  }
>
  Buy Now ⚡
</button>
        </div>
      </div>
    </div>
  );
}
