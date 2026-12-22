import { useCallback, useEffect, useState } from "react";
import PropTypes from "prop-types";
import axios from "axios";
import { toast } from "react-toastify";
import useCategories from "../../hooks/useCategories";
import "./Categories.css";

const Categories = ({ url, token }) => {
  const { categories, loading, hasError, refreshCategories } = useCategories(url);
  const [products, setProducts] = useState([]);
  const [newName, setNewName] = useState("");
  const [editedId, setEditedId] = useState(null);
  const [editedName, setEditedName] = useState("");

  const axiosConfig = { headers: { Authorization: `Bearer ${token}` } };

  const fetchProducts = useCallback(async () => {
    try {
      const response = await axios.get(`${url}/api/products`);
      setProducts(response.data.data);
    } catch (error) {
      console.error("Erreur API produits :", error);
    }
  }, [url]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const countProducts = (slug) => products.filter((p) => p.category === slug).length;

  // Envoie la requête, affiche le résultat et recharge la liste. Renvoie true si tout va bien.
  const sendRequest = async (request) => {
    try {
      const response = await request();
      toast.success(response.data.message);
      await refreshCategories();
      return true;
    } catch (error) {
      console.error("Erreur catégorie :", error);
      toast.error(error.response?.data?.message || "Impossible de joindre le serveur");
      return false;
    }
  };

  const createCategory = async (event) => {
    event.preventDefault();
    const isCreated = await sendRequest(() =>
      axios.post(`${url}/api/categories`, { name: newName }, axiosConfig)
    );
    if (isCreated) setNewName("");
  };

  const startEditing = (category) => {
    setEditedId(category._id);
    setEditedName(category.name);
  };

  const renameCategory = async (event) => {
    event.preventDefault();
    const isRenamed = await sendRequest(() =>
      axios.put(`${url}/api/categories/${editedId}`, { name: editedName }, axiosConfig)
    );
    if (isRenamed) setEditedId(null);
  };

  const removeCategory = async (category) => {
    if (!window.confirm(`Supprimer la catégorie « ${category.name} » ?`)) return;
    await sendRequest(() => axios.delete(`${url}/api/categories/${category._id}`, axiosConfig));
  };

  if (loading) {
    return <p style={{ padding: "20px" }}>Chargement des catégories...</p>;
  }

  if (hasError) {
    return <p style={{ padding: "20px" }}>Impossible de charger les catégories pour le moment.</p>;
  }

  return (
    <div className="categories">
      <h2>Catégories de la carte</h2>

      <form className="category-form" onSubmit={createCategory}>
        <input
          type="text"
          aria-label="Nom de la nouvelle catégorie"
          placeholder="Ex : Desserts"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          maxLength={40}
          required
        />
        <button type="submit" className="category-btn category-btn-main">
          Créer la catégorie
        </button>
      </form>

      <p className="category-help">
        Une catégorie sans produit n&apos;apparaît pas sur la borne. Seule une catégorie vide peut être supprimée.
      </p>

      <ul className="category-list">
        {categories.map((category) => {
          const count = countProducts(category.slug);

          return (
            <li key={category._id} className="category-row">
              {editedId === category._id ? (
                <form className="category-form" onSubmit={renameCategory}>
                  <input
                    type="text"
                    aria-label={`Nouveau nom de ${category.name}`}
                    value={editedName}
                    onChange={(e) => setEditedName(e.target.value)}
                    maxLength={40}
                    required
                    autoFocus
                  />
                  <button type="submit" className="category-btn category-btn-main">
                    Enregistrer
                  </button>
                  <button type="button" className="category-btn" onClick={() => setEditedId(null)}>
                    Annuler
                  </button>
                </form>
              ) : (
                <>
                  <div>
                    <p className="category-name">{category.name}</p>
                    <p className="category-count">
                      {count} produit{count > 1 ? "s" : ""}
                    </p>
                  </div>
                  <div className="category-actions">
                    <button type="button" className="category-btn" onClick={() => startEditing(category)}>
                      Modifier
                    </button>
                    <button
                      type="button"
                      className="category-btn category-btn-delete"
                      onClick={() => removeCategory(category)}
                      disabled={count > 0}
                      title={count > 0 ? "Supprimez d'abord les produits de cette catégorie" : undefined}
                    >
                      Supprimer
                    </button>
                  </div>
                </>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

Categories.propTypes = {
  url: PropTypes.string.isRequired,
  token: PropTypes.string.isRequired,
};

export default Categories;
