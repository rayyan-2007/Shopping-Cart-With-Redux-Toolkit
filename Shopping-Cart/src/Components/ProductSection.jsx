import { addToCart } from "../Redux.jsx/CartSlice";
import { removeFromCart } from "../Redux.jsx/CartSlice";
import { useDispatch, useSelector } from "react-redux";
import ProductData from "../Data/Product.json";

const ProductSection = () => {
 
 const dispatch = useDispatch();

  const CartItem = useSelector((state)=>(state.cart.cartItem))
  return (
    <>
      <div className="Product-Grid">
        {ProductData.products.map((product) => (
          <div className="card-parent" key={product.id}>
            <img
              className="card-image"
              src={product.image}
              alt={product.name}
            />
            <h3>{product.title}</h3>
            <p>₹{product.price}</p>
            <p className="star">{product.rating.rate}</p>
            {CartItem.some((item) => item.id === product.id) ? (
              <button
                className="remove"
                onClick={() => {
                  dispatch(removeFromCart(product.id));
                }}
              >
                Remove From Cart
              </button>
            ) : (
              <button
                className="add"
                onClick={() => {
                  dispatch(addToCart({id: product.id, quantity: 1}));
                }}
              >
                Add to cart
              </button>
            )}
          </div>
        ))}
      </div>
    </>
  );
};

export default ProductSection;
