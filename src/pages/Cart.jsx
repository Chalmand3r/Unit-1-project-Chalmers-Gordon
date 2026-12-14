import { Link } from "react-router-dom";
import "../css/cart.css";

function Cart({ cart, removeFromCart }) {
  return (
    <div className="cart-container">
      <h2>Added Items</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <ul>
          {cart.map((item) => (
            <li key={item.id}>
              <h3>{item.name}</h3>
              <p>Type: {item.type}</p>
              <p>{item.description}</p>
              <button onClick={() => removeFromCart(item.id)}>Remove</button>
            </li>
          ))}
        </ul>
      )}
      {cart.length > 0 && (
        <p>Total Items: {cart.length}</p>
      )}
      <Link to="/checkout"><button>Continue</button></Link>
      <Link to="/categories"><button>Add Items</button></Link>
    </div>
  );
}

export default Cart;