import { Link } from "react-router-dom";
import insuranceData from "../data/insuranceData.js";
import "../css/categories.css";

function Categories() {
  return (
    <main className="categories-container">
      <h1 className="categories-title">Types of Insurance</h1>
      <section className="categories-list">
        {insuranceData.map((category) => (
          <div key={category.id} className="category-card">
            <h2 className="category-name">{category.name}</h2>
            <p className="category-description"><strong>Description:</strong> {category.description}</p>
            <p className="category-coverage"><strong>Coverage:</strong> {category.coverage}</p>
            <Link to={category.route} className="learn-more-link">
              Learn More
            </Link>
          </div>
        ))}
      </section>
      </main>
  );
}

export default Categories;