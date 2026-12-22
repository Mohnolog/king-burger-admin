import "./Home.css";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";

const Home = ({ user }) => {
  const username = user?.account?.username || "Admin";

  return (
    <div className="home">
      <header className="home-header">
        <h1>Bonjour, {username} 👋</h1>
        <p>Bienvenue sur votre espace de gestion Burger King.</p>
      </header>

      <div className="dashboard-grid">
        <Link to="/add" className="dashboard-card">
          <div className="card-icon">➕</div>
          <div className="card-info">
            <h3>Ajouter un produit</h3>
            <p>Créer un nouvel article dans le menu</p>
          </div>
        </Link>

        <Link to="/list" className="dashboard-card">
          <div className="card-icon">📋</div>
          <div className="card-info">
            <h3>Liste des produits</h3>
            <p>Consulter ou supprimer des articles</p>
          </div>
        </Link>

        <Link to="/categories" className="dashboard-card">
          <div className="card-icon">🗂️</div>
          <div className="card-info">
            <h3>Catégories</h3>
            <p>Créer, renommer ou supprimer des catégories</p>
          </div>
        </Link>

        <Link to="/orders" className="dashboard-card">
          <div className="card-icon">🛍️</div>
          <div className="card-info">
            <h3>Commandes</h3>
            <p>Suivre et traiter les commandes en cours</p>
          </div>
        </Link>
      </div>
    </div>
  );
};

Home.propTypes = {
  user: PropTypes.object,
};

export default Home;