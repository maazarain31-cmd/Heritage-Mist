import React from "react";
import img1 from "../assets/img1.jpg";
import img2 from "../assets/img2.jpg";

export default function Home() {
  return (
    <div className="home">
      <h1>Welcome to Heritage Mist</h1>
      <p>Discover our premium perfumes with elegance and class.</p>
      <div className="product-gallery">
        <img src={img1} alt="Perfume 1" className="gallery-img" />
        <img src={img2} alt="Perfume 2" className="gallery-img" />
      </div>
    </div>
  );
}
