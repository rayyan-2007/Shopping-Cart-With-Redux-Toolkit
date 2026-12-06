import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./Pages/Home";
import Cart from "./pages/Cart";
import Error from "./Pages/Error";


//createBrowserRouter()	Creates routing rules
//RouterProvider makes your routing configuration available to the application.
//router={Router} passes the configuration you created earlier.
const Router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/cart",
    element: <Cart />,
  },
  {
    path: "/*",
    element: <Error />,
  },
]);

const App = () => { 

  // function removefromcart(id) {
  //   //Keep everything except the product I want to remove.
  //   const removeProductId = isClicked.filter((product) => product.id !== id);
  //   setisClicked(removeProductId);
  //   setCount(count - 1);
  // }

  // function addtocart(id, quantity) {
  //   //.some() checks whether at least one product in the array satisfies the condition.
  //   //Check whether the product already exists
  //   const cartItem = isClicked.some((item) => item.id === id);
  //   //preventing duplicate products.
  //   if (cartItem) {
  //     //do nothing
  //   } else {
  //     //The spread operator (...) copies the existing array elements.
  //     setisClicked([...isClicked, { id, quantity }]);
  //     setCount(count + 1);
  //   }
  // }

  //Context API – Sharing Data Between Components
  return (
            <RouterProvider router={Router} />
  );
};
export default App;
