import { useState } from "react";
import MenuList from "../components/MenuList";
import { useDebounce } from "../hooks/useDebounce";
import { useFetch } from "../hooks/useFetch";

function MenuPage() {
  const [query, setQuery] = useState("");

  const debounced = useDebounce(query, 400);

  const { data: dishes, isLoading, error } = useFetch("/menu.json");

  if (isLoading) {
    return <p>Loading menu...</p>;
  }

  if (error) {
     return <p>Could not load menu. Please try again later.</p>;
  }

  const filtered = dishes.filter((d) =>
    d.name.toLowerCase().includes(debounced.toLowerCase())
  );

  return (
    <div>
      <h2>CampusEats Menu</h2>

      <input
  className="search-box"
  value={query}
  onChange={(e) => setQuery(e.target.value)}
  placeholder="Search dishes..."
/>

      <MenuList dishes={filtered} />
    </div>
  );
}

export default MenuPage;