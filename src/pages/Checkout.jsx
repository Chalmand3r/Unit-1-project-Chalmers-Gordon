import { useState } from "react";
import { Link } from "react-router-dom";
import "../css/checkout.css";

function Checkout({ cart }) {
    const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    address: "",
});

const [submitted, setSubmitted] = useState(false);
const [error, setError] = useState("");

if (cart.length === 0) {
    return (
      <main className="checkout-container">
        <h1>Checkout</h1>
        <p>Your cart is empty. Please add items to continue.</p>
        <Link to="/categories"><button>Add Items</button></Link>
      </main>
    );
  }

function handleChange(event) {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value
    });
  }

  function handleSubmit(event) {
  event.preventDefault();
  
  if (!formData.firstName || !formData.lastName || !formData.phone || !formData.email || !formData.address) {
    setError("Please fill in all required fields.");
    setSubmitted(false)
    return;
  }
    setError("");
    setSubmitted(true);
  }
  
  return (
    <main className="checkout-container">
      <h1>Enter Your Contact Information</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          value={formData.firstName}
          onChange={handleChange}
        />

        <input
          type="text"
          name="lastName"
          placeholder="Last Name"
          value={formData.lastName}
          onChange={handleChange}
        />

        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
        />

        <input
          type="text"
          name="address"
          placeholder="Address"
          value={formData.address}
          onChange={handleChange}
        />

        <button type="submit">
          Submit
        </button>
      </form>

      {error && (
        <p className="error-message">
          Please fill in all required fields.
        </p>
      )}

      {submitted && (
  <p className="success-message">
    Information submitted successfully!
  </p>
)}
    </main>
  );
}

export default Checkout;