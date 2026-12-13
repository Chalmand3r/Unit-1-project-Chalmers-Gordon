import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Categories from "./pages/Categories.jsx";
import Health from "./pages/Health.jsx";
import Life from "./pages/Life.jsx";
import Vehicle from "./pages/Vehicle.jsx";
import Property from "./pages/Property.jsx";
import Liability from "./pages/Liability.jsx";
import Business from "./pages/Business.jsx";
import Cart from "./pages/Cart.jsx";
import Checkout from "./pages/Checkout.jsx";

function App() {
  const [cart, setCart] = useState([]);

  function addToCart(item) {
    const itemExists = cart.some((cartItem) => cartItem.id === item.id);
    if (itemExists) {
      alert("This item is already in your cart.");
      return;
    }
    setCart([...cart, item]);
  }

  function removeItem(id) {
    setCart(
      cart.filter(
        (item) => item.id !== id
      )
    );
  }

  return (
    <>
      <Header />
      <Routes>
        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/about"
          element={<About />}
        />

        <Route
          path="/contact"
          element={<Contact />}
        />

        <Route
          path="/categories"
          element={<Categories />}
        />

        <Route
          path="/health"
          element={<Health addToCart={addToCart} />}
        />

        <Route
          path="/life"
          element={<Life addToCart={addToCart} />}
        />

        <Route
          path="/vehicle"
          element={<Vehicle addToCart={addToCart} />}
        />

        <Route
          path="/property"
          element={<Property addToCart={addToCart} />}
        />

        <Route
          path="/liability"
          element={<Liability addToCart={addToCart} />}
        />

        <Route
          path="/business"
          element={<Business addToCart={addToCart} />}
        />

        <Route
          path="/cart"
          element={<Cart cart={cart} removeFromCart={removeItem} />}
        />

        <Route
          path="/checkout"
          element={<Checkout cart={cart} />}
        />
      </Routes>
      <Footer />
    </>
  );
}

export default App;