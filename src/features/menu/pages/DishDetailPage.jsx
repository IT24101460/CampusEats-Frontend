import { useParams, Link } from "react-router-dom";

const dishes = [
  { id: 1, name: "Kottu Roti" },
  { id: 2, name: "Fried Rice" },
  { id: 3, name: "Veg Sub" },
  { id: 4, name: "Watalappan" },
  { id: 5, name: "Iced Milo" },
];

function DishDetailPage() {
  const { id } = useParams();

  const dish = dishes.find((item) => item.id === Number(id));

  if (!dish) {
    return (
      <div>
        <h2>404 — Dish not found</h2>
        <p>The requested dish does not exist.</p>
        <Link to="/">← Back to menu</Link>
      </div>
    );
  }

  return (
    <div>
      <h2>{dish.name}</h2>

      <p>Dish ID: {dish.id}</p>

      <Link to="/">← Back to menu</Link>
    </div>
  );
}

export default DishDetailPage;