import { useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";


const Header = () => {

  const [showCategories, setCategories] = useState(false);

  const CartItem = useSelector((state)=>state.cart.cartItem)

 const count = CartItem.length;

  function SetCategory() {
    setCategories(!showCategories);
  }

  return (
    <>
      <div className="Header-parent">
        <div className="logo-p1">
          <p className="logo">
            <i className="fa-brands fa-amazon"></i>
          </p>
        </div>

        <div className="navigate-parent">
          <h3>Home</h3>
          <h3>Products</h3>
          <h3>Categories</h3>
          <h3>About</h3>
        </div>

        <div className="forResponsive">
          <button className="bar" onClick={SetCategory}>
            <i className="fa-solid fa-bars"></i>
          </button>
          <input placeholder="Enter what you want..." className="mobile" />
        </div>

        <div
          className={` Categories Category-toggle ${showCategories ? "open" : "close"}`}
        >
          <h2>Home</h2>
          <h2>Products</h2>
          <h2>Categories</h2>
          <h2>About</h2>
        </div>

        <Link to="/cart">
          <button className="logo-p2">
            <p className="cart-logo">
              <i className="fa-solid fa-cart-arrow-down"></i>
              <span>Cart: {count}</span>
            </p>
          </button>
        </Link>
      </div>
    </>
  );
};

export default Header;
