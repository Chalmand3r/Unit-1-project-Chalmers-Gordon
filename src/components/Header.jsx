import { Link } from "react-router-dom";
import logo from "../assets/InsuranceBuddy.jpeg";
import "../css/header.css"

function Header() {
  return (
    <header className="header">
      <img className="logo" src={logo} alt="Insurance Buddy Logo" />
      <h1 className="title">Insurance Buddy</h1>
 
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