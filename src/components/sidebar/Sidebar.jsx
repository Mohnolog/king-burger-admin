import "./Sidebar.css";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="sidebar-options">

        <NavLink 
          to="/" 
          end 
          className={({ isActive }) => `sidebar-option ${isActive ? "active" : ""}`}
        > 
          <span className="sidebar-emoji">🏠</span>
          <p>Accueil</p>
        </NavLink>
        
        <NavLink 
          to="/add" 
          className={({ isActive }) => `sidebar-option ${isActive ? "active" : ""}`}
        >
          <span className="sidebar-emoji">➕</span>
          <p>Ajouter un produit</p>
        </NavLink>

        <NavLink 
          to="/list" 
          className={({ isActive }) => `sidebar-option ${isActive ? "active" : ""}`}
        >
          <span className="sidebar-emoji">📋</span>
          <p>Liste des produits</p>
        </NavLink>

        <NavLink 
          to="/categories" 
          className={({ isActive }) => `sidebar-option ${isActive ? "active" : ""}`}
        >
          <span className="sidebar-emoji">🗂️</span>
          <p>Catégories</p>
        </NavLink>

        <NavLink 
          to="/orders" 
          className={({ isActive }) => `sidebar-option ${isActive ? "active" : ""}`}
        >
          <span className="sidebar-emoji">🛍️</span>
          <p>Commandes</p>
        </NavLink>

      </div>
    </div>
  );
};

export default Sidebar;