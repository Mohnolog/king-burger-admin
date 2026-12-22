import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import "./List.css";
import axios from "axios";
import { toast } from "react-toastify";
import useCategories from "../../hooks/useCategories";

const List = ({ url, token }) => {
  const { categories } = useCategories(url);
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);

  // Charger la liste des produits
  const fetchList = async () => {
    try {
      const response = await axios.get(`${url}/api/products`);
      if (response.data.success) {
        setList(response.data.data);
      } else {
        toast.error("Erreur lors de la récupération des produits");
      }
    } catch (error) {
      console.error("Erreur API :", error);
      toast.error("Impossible de charger les produits");
    } finally {
      setLoading(false);
    }
  };

  // Supprimer un produit
  const removeFood = async (foodId) => {
    try {
      const response = await axios.delete(`${url}/api/products/${foodId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.data.success) {
        toast.success("Produit supprimé !");
        await fetchList(); // Rafraîchir la liste
      } else {
        toast.error("Erreur lors de la suppression");
      }
    } catch (error) {
      console.error("Erreur suppression :", error);
      toast.error(error.response?.data?.message || "Impossible de supprimer le produit");
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  if (loading) {
    return <p style={{ padding: "20px" }}>Chargement des produits...</p>;
  }

  return (
    <div className="list add flex-col">
      <h2>Liste de tous les produits</h2>
      <div className="list-table">
        <div className="list-table-format title">
          <b>Image</b>
          <b>Nom</b>
          <b>Catégorie</b>
          <b>Prix</b>
          <b>Action</b>
        </div>

        {list.map((item) => (
          <div key={item._id} className="list-table-format">
            <img src={item.image} alt={item.name} />
            <p>{item.name}</p>
            <p>{categories.find((c) => c.slug === item.category)?.name || item.category}</p>
            <p>{item.price.toFixed(2)} €</p>
            <p onClick={() => removeFood(item._id)} className="cursor delete-btn">
              X
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

List.propTypes = {
  url: PropTypes.string.isRequired,
  token: PropTypes.string.isRequired,
};

export default List;