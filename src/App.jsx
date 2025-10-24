import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Error from "./components/Error/Error";
import Home from "./components/Home/Home";
import Products from "./components/Products/Products";
import Cart from "./components/Cart/Cart";
import Brands from "./components/Brands/Brands";
import Categories from "./components/Categories/Categories";
import Register from "./components/Register/Register";
import Login from "./components/Login/Login";
import NotFound from "./components/NotFound/NotFound";
import AuthContextProvider from "./context/AuthContext";
import Security from "./components/Security/Security";
import ProductDetails from "./components/ProductDetails/ProductDetails";
import CartContextProvider from "./context/CartContext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Checkout from "./components/Checkout/Checkout";
import MyOrders from "./components/MyOrders/MyOrders";
import CategoriesDetails from "./components/CategoriesDetails/CategoriesDetails";
import Wishlist from "./components/WishList/WishList";
import WishlistProvider from "./context/WishlistContext";
import ForgetPassword from "./components/ForgetPassword/ForgetPassword";
import ResetPassword from "./components/ResetPassword/ResetPassword";
import { SearchProvider } from "./context/SearchContext";
import BrandDetails from "./components/BrandDetails/BrandDetails";

function App() {
  const router = createBrowserRouter([
    {
      path: "",
      element: <Layout />,
      errorElement: <Error />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "/products",
          element: <Products />,
        },
        {
          path: "/cart",
          element: <Cart />,
        },
        {
          path: "/checkout",
          element: <Checkout />,
        },
        {
          path: "/allorders",
          element: <MyOrders />,
        },
        {
          path: "/brands",
          element: <Brands />,
        },
        {
          path: "/brands/:id",
          element: <BrandDetails />,
        },
        {
          path: "/categories",
          element: <Categories />,
        },
        {
          path: "/categories/:id",
          element: <CategoriesDetails />,
        },
        {
          path: "/wishlist",
          element: <Wishlist />,
        },
        // {
        //   path: "/profile",
        //   element: (
        //     <Profile />
        //   ),
        // },
        {
          path: "/product-details/:id/:category",
          element: <ProductDetails />,
        },
        {
          path: "/register",
          element: <Register />,
        },
        {
          path: "/Login",
          element: <Login />,
        },
        {
          path: "/forgetPassword",
          element: <ForgetPassword />,
        },
        {
          path: "/resetPassword",
          element: <ResetPassword />,
        },
        {
          path: "*",
          element: <NotFound />,
        },
      ],
    },
  ]);

  return (
    <>
      <AuthContextProvider>
        <CartContextProvider>
          <WishlistProvider>
            <SearchProvider>
              <RouterProvider router={router} />
              <ToastContainer />
            </SearchProvider>
          </WishlistProvider>
        </CartContextProvider>
      </AuthContextProvider>
    </>
  );
}

export default App;
