import React from "react";

import { BrowserRouter, Route, Routes } from "react-router-dom";
import ProductoScreen from "../pages/ProductoScreen";
import VentasScreen from "../pages/VentasScreen";
import UsuariosScreen from "../pages/UsuariosScreen";
import LayoutComponent from "../components/LayoutComponent";

const AppRouter = () => {
  return (
    <BrowserRouter>
      <LayoutComponent>
        <Routes>
          <Route path="/" element={<ProductoScreen />} />
          <Route path="/ventas" element={<VentasScreen />} />
          <Route path="/usuarios" element={<UsuariosScreen />} />
        </Routes>
      </LayoutComponent>
    </BrowserRouter>
  );
};

export default AppRouter;
