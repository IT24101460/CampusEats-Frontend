import { Routes, Route } from "react-router-dom";

import MenuPage from "../features/menu/pages/MenuPage";
import DishDetailPage from "../features/menu/pages/DishDetailPage";
import OrderPage from "../features/menu/pages/OrderPage";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<MenuPage />} />

      <Route
        path="/dish/:id"
        element={<DishDetailPage />}
      />

      <Route
        path="/order"
        element={<OrderPage />}
      />

      <Route
        path="*"
        element={<p>404 — Page not found</p>}
      />
    </Routes>
  );
}

export default AppRoutes;