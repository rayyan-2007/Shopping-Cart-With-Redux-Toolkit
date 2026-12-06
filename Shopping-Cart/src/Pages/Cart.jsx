import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateQuantity } from "../Redux.jsx/CartSlice"
import ProductData from "../Data/Product.json";
import cartimg from "../assets/cartimg.png";
import CartHeader from "./CartHeader";
import { Link } from "react-router-dom";


const Cart = () => {
  //dateQuantity controls the quantity dropdown UI.

  const [UpdateQuantity, setUpdateQuantity] = useState({});
  const dispatch = useDispatch();

  const CartItem = useSelector((state) => state.cart.cartItem);
  //The filter() method creates a new array containing only the elements that satisfy a particular condition.
  const filterproduct = ProductData.products.filter((filtercart) => {
    //The some() method checks whether at least one element satisfies a condition.
    return CartItem.some((item) => item.id === filtercart.id);
  });

  //calculating the total price of all products in the cart.
  //The reduce() method processes an array and reduces it to a single value.
  const SubTotal = CartItem.reduce((total, currentValue) => {
    //The find() method returns the first element that satisfies a condition.
    const Product = ProductData.products.find(
      (product) => product.id === currentValue.id,
    );

    return (total = total + currentValue.quantity * Product.price);
  }, 0);

  //message controls the warning message.
  const [message, setmessage] = useState({});

  const TotalProducts = CartItem.length;

  return (
    <>
      <div className="cart-btn-parent">
        <CartHeader />
      </div>

      {CartItem.length === 0 ? (
        <div className="Cart-Img">
          <img className="images" src={cartimg} />
        </div>
      ) : (
        <>
          {filterproduct.map((product) => {
            const cartItem = CartItem.find((item) => item.id === product.id);

            const totalPrice = product.price * cartItem.quantity;

            return (
              <div className="cart-parent" key={product.id}>
                <div className="img-parent">
                  <img
                    className="cart-image"
                    src={product.image}
                    alt={product.name}
                  />

                  <div className="label-parent">
                    <h2 className="Title">{product.title}</h2>
                    {product.status === true ? (
                      <h4 className="status1">In Stock</h4>
                    ) : (
                      <h4 className="status2">Out of Stock</h4>
                    )}

                    {UpdateQuantity[product.id] ? (
                      <div>
                        <select
                          className="select-p"
                          value={cartItem?.quantity}
                          readOnly
                        >
                          <option value="1">{cartItem?.quantity}</option>
                        </select>
                        <button
                          className="update"
                          onClick={() => {
                            setUpdateQuantity((current) => ({
                              ...current,
                              [product.id]: false,
                            }));
                            setmessage((current) => ({
                              ...current,
                              [product.id]: false,
                            }));
                          }}
                        >
                          Update
                        </button>
                      </div>
                    ) : (
                      <select
                        onChange={(e) => {
                          let newQuantity = Number(e.target.value);

                          if (newQuantity === 10) {
                            setUpdateQuantity((current) => ({
                              ...current,
                              [product.id]: true,
                            }));
                            setmessage((current) => ({
                              ...current,
                              [product.id]: true,
                            }));
                            newQuantity = 1;
                          }
                          dispatch(
                            updateQuantity({
                              id: product.id,
                              quantity: newQuantity,
                            }),
                          );
                        }}
                        className="select-p"
                        value={cartItem.quantity}
                      >
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="5">5</option>
                        <option value="6">6</option>
                        <option value="7">7</option>
                        <option value="8">8</option>
                        <option value="9">9</option>
                        <option value="10">10+</option>
                      </select>
                    )}
                  </div>
                </div>

                <div className="price-parent ">
                  <div className="cart-info">
                    <h3>
                      <h3 className="Price">₹{product.price}</h3>
                    </h3>
                  </div>

                  <div className="cart-info">
                    <h3>
                      <p>Total:</p> <h3 className="Total">₹{totalPrice}</h3>
                    </h3>
                  </div>

                  {message[product.id] ? (
                    <h5 className="message">
                      This seller has only 9 products!
                    </h5>
                  ) : (
                    <p></p>
                  )}
                </div>
              </div>
            );
          })}

          <div className="summary">
            <hr className="one"></hr>

            <hr className="one"></hr>
          </div>

          <div className="cart-summary">
            {
              <>
                <div className="summary-row">
                  <h3>TOTAL PRODUCTS:</h3>
                  <h3>{TotalProducts}</h3>
                </div>
              </>
            }

            {
              //Immediately Invoked Function Expression
              //Create a function and run it immediately.\
              //(          start wrapping
              //()         function has no parameters
              //=>         arrow function
              //{          function body starts
              //}          function body ends
              //)          end wrapping
              //()         run this function now
              (() => {
                const totalQuantity = CartItem.reduce(
                  (total, current) => total + current.quantity,
                  0,
                );
                return (
                  <>
                    <div className="summary-row">
                      <h3 className="totalQuantity">TOTAL QUANTITY:</h3>
                      <h3>{totalQuantity}</h3>
                    </div>

                    <div className="summary-row">
                      <h3 className="shipping">SHIPPING CHARGES:</h3>
                      <p>FREE</p>
                    </div>

                    <div className="summary-row">
                      <h3> SUB-TOTAL:</h3>
                      <h3>₹{SubTotal}</h3>
                    </div>
                  </>
                );
              })()
            }

            <hr className="one"></hr>
            <hr className="one"></hr>

            <div className="summary-row total-row">
              <h3>TOTAL PRICE:</h3>
              <h2>₹{SubTotal}</h2>
            </div>

            <hr className="one"></hr>
            <hr className="one"></hr>

            <Link
              className="link"
              to="https://www.amazon.in/gp/bestsellers/computers/ref=zg_bs_nav_computers_0"
            >
              <div className=" link chk-parent">
                <button className="checkout-btn">CHECKOUT</button>
              </div>
            </Link>
          </div>
        </>
      )}
    </>
  );
};

export default Cart;
