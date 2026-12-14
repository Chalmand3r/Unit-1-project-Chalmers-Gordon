import { Link } from "react-router-dom";
import logo from "../assets/InsuranceBuddy.jpeg";
import Navbar from "./navbar";
import "../css/header.css"

function Header() { //add logo to website //add title to website //create a navbar to move between pages
  return (
    <header className="header">
      <img className="logo" src={logo} alt="Insurance Buddy Logo" /> 
      <h1 className="title">Insurance Buddy</h1> 
      <Navbar />
    </header>
  );
}

export default Header;