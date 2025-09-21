import React from "react";
import "./Featured.css"; 
import { useNavigate } from "react-router-dom";

const featuredCollections = [
  {
    name: "Shop By Category",
    products: [
      { id: 1, name: "Unstitched", image: "/images/women-unstitched.jpg", link:"women/unstitched" },
      { id: 2, name: "Ready-to-Wear", image: '/images/women-stitched.jpg', link:"women/ready-to-wear"},
      { id: 3, name: "Men", image: "/images/men-unstitched.jpg", link:"men/unstitched" },
      { id: 4, name: "Western", image: '/images/women-western.jpg' , link:"women/western" },
      { id: 5, name: "Stitched", image: "/images/men-stitched.jpg" , link:"men/stitched"},
      { id: 6, name: "SleepWear", image: '/images/women-sleepwear.jpg' , link:"women/sleepwear" },
      { id: 7, name: "For Him", image: "/images/forHim.jpg" , link:"men/fragrances"},
      { id: 8, name: "For Her", image: "/images/forHer.jpg", link:"women/fragrances" },
    ],
  },
];


const Featured = () => {
  const navigate = useNavigate();

  const handleClick = (product) => {
    navigate(`/category/${product.link}`);
  };
  return (
    <div className="featured-container" >
      {featuredCollections.map((collection) => (
        <div key={collection.name} className="collection">
          <h2 className="collection-title">{collection.name}</h2>
          <div className="products-grid">
            {collection.products.map((product) => (
              <div key={product.id} className="product-card" onClick={()=>handleClick(product)}>
                <img src={product.image} alt={product.name} className="product-image" />
                <h3 className="product-name">{product.name}</h3>
                <p className="product-price">{product.price}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Featured;
