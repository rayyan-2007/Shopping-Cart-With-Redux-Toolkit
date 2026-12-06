import React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";

const CartHeader = () => {
  return (
    <div className="H-parent">
      <div className="logo-p1">
        <p className="logo">
          <i className="fa-brands fa-amazon"></i>
        </p>
      </div>

      <div className="N-parent">
        <h3>Home</h3>
        <h3>Products</h3>
        <h3>Categories</h3>
        <h3>About</h3>
      </div>

      <div className="forResponsive">
        <button className="bar">
          <i className="fa-solid fa-bars"></i>
        </button>
        <input placeholder="Enter what you want..." className="mobile" />
      </div>

      <Link className="back-home" to="/">
        <div className="btn-parent">
          <button className="btn">
            <i className="fa-solid fa-angles-left"></i>
            𝙱𝚊𝚌𝚔
          </button>
        </div>
      </Link>
    </div>
  );
};

export default CartHeader;
