
import { Link } from "react-router-dom";
import { categories } from "../../utils/productHelpers";
import "./CategoryNavigation.css";

function CategoryNavigation() {
  return (
    <nav
      className="category-navigation"
      aria-label="Product categories"
    >
      <div className="category-navigation__list">
        {categories.map((category) => (
          <div
            className="category-navigation__item"
            key={category.id}
          >
            <Link
              className="category-navigation__link"
              to={`/category/${category.slug}`}
            >
              <span>{category.name}</span>
            </Link>
          </div>
        ))}
      </div>
    </nav>
  );
}

export default CategoryNavigation;
