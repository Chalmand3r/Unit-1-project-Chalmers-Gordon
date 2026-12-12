import { Link } from 'react-router-dom';
import About from './About.jsx';
import contact from './Contact.jsx';
import header from '../components/Header.jsx';
import App from '../App.jsx';

function Home() {
  return (
    <>
    <div className="home-container">
      <h1 className="home-title">Home</h1>

      <h2 className="home-intro">Welcome to Insurance Buddy. To learn about different types of insurance, click the button below.</h2>

      <Link to="/categories">
      <button className="start-btn">Start Here</button></Link>
    </div>
    </>
  );
}

export default Home;