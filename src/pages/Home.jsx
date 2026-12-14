import { Link } from 'react-router-dom';
import "../css/home.css";

function Home() {
  return (
    <div className="home-container">
      <h1 className="home-title">Home</h1>

      <p className="home-intro">Welcome to Insurance Buddy. To learn about different types of insurance, click the button below.</p>

      <Link to="/categories" className="start-btn">
      <button >Start Here</button></Link>
    </div>
  );
}

export default Home;