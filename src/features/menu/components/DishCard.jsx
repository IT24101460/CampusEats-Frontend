import { Link } from "react-router-dom";

function DishCard({ dish }) {
  return (
    <Link
      to={`/dish/${dish.id}`}
      style={{
        textDecoration: "none",
        color: "inherit",
      }}
    >
      <article className="dish-card">
        <h3>{dish.name}</h3>

        <p className="price">
          Rs. {dish.price.toFixed(2)}
        </p>

        <p className="category">
          {dish.category}
        </p>

        {!dish.available && (
          <p className="sold-out">
            Sold out
          </p>
        )}
      </article>
    </Link>
  );
}

export default DishCard;