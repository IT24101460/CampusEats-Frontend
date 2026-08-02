import { NavLink } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";

function App() {
  return (
    <>
      <header>
        <h1>CampusEats Dashboard</h1>

        <nav>
          <NavLink to="/">Menu</NavLink>
          <NavLink to="/order">Order</NavLink>
        </nav>
      </header>

      <main>
        <AppRoutes />
      </main>
    </>
  );
}

export default App;