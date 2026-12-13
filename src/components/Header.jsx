import { Link } from "react-router-dom";
import logo from "../assets/InsuranceBuddy.jpeg";

function Header() {
  return (
    <header className="header">
      <h1 className="title">Insurance Buddy</h1>
      <img className="logo" src={logo} alt="Insurance Buddy Logo" />

      <nav className="navbar">
        <Link to="/">Home</Link>

        <Link to="/about">About</Link>

        <Link to="/contact">Contact</Link>

        <Link to="/cart">Cart</Link>
      </nav>
    </header>
  );
}

export default Header;