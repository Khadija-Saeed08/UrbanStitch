import React, { useEffect, useState } from "react";
import { useParams ,useNavigate} from "react-router-dom";
import axios from "axios";
import "./Products.css";


const Products = () => {
  const { category } = useParams();
  const { subCategory } = useParams();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/${category}/${subCategory}`)
      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err));
  }, [category,subCategory]);

    const navigate = useNavigate();

    const handleClick = (product) => {
    navigate(`/${category}/${subCategory}/${product._id}`);
  };

  return (

    
    <div className="display-container">
      <h2 className="display-title">{subCategory}</h2>
      <div className="products-grid">
        {products.map((p) => (
          <div key={p._id} className="product-card" onClick={()=>{handleClick(p)}}>
            <img src={p.images[0]} alt={p.name} className="product-image" />
            <h3 className="product-name">{p.name}</h3>
            <p className="product-price">${p.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
