import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "./ProductDetails.css";

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/product-details/${id}`) // backend route to get single product by ID
      .then((res) => setProduct(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!product) return <div className="pd-loading">Loading...</div>;

  return (
    <div className="pd-container">
      <div className="pd-images">
        {product.images.map((img, index) => (
          <img key={index} src={img} alt={product.name} className="pd-image" />
        ))}
      </div>
      <div className="pd-info">
        <h1 className="pd-name">{product.name}</h1>
        <p className="pd-category">
          Category: {product.category} / {product.subCategory}
        </p>
        <p className="pd-description">{product.description}</p>
        <p className="pd-price">${product.price}</p>
        <p className="pd-stock">
          {product.stock > 0 ? `In Stock: ${product.stock}` : "Out of Stock"}
        </p>
        <button className="pd-btn" disabled={product.stock === 0}>
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductDetails;
