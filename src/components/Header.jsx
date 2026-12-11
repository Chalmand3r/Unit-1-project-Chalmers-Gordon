import { Link } from "react-router-dom";
import logo from "../assets/InsuranceBuddy.jpeg";

function Header() {
  return (
    <header>
      <h1>Insurance Buddy</h1>
      <img src={logo} alt="Insurance Buddy Logo" />

      <nav>
        <Link to="/">Home</Link>
        <br />
        <Link to="/about">About</Link>
        <br />
        <Link to="/contact">Contact</Link>
      </nav>
    </header>
  );
}

export default Header;