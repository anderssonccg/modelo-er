import { Link } from "react-router-dom";

const NavItem = ({ to, label }) => {
  return (
    <Link
      to={to}
      className="h-full px-4 py-4 hover:bg-gray-100 transition-colors duration-200"
    >
      {label}
    </Link>
  );
};

export const NavBar = () => {
  return (
    <nav className="w-full h-[60px] bg-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 flex justify-between items-center h-full">
        <h1 className="font-bold text-xl">Aplicación de Notas</h1>
        <div className="flex space-x-2">
          <NavItem to="/" label="Inicio" />
          <NavItem to="/modelo-er" label="Modelo ER" />
          <NavItem to="/operaciones-prueba" label="Operaciones de Prueba" />
          <NavItem to="/integrantes" label="Integrantes" />
        </div>
      </div>
    </nav>
  );
};


