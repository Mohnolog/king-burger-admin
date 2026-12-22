import { useEffect, useState, useCallback } from "react";
import "./Orders.css";
import axios from "axios";
import { toast } from "react-toastify";
import PropTypes from "prop-types";

const Orders = ({ url, token }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Configuration de l'en-tête Authorization
  const axiosConfig = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  // Charger les commandes
  const fetchAllOrders = useCallback(async () => {
    try {
      const response = await axios.get(`${url}/api/orders`, axiosConfig);
      if (response.data.success) {
        setOrders(response.data.data);
      } else {
        toast.error("Erreur lors de la récupération des commandes");
      }
    } catch (error) {
      console.error("Erreur API :", error);
      toast.error("Impossible de charger les commandes");
    } finally {
      setLoading(false);
    }
  }, [url, token]);

  // Modifier le statut
  const handleStatusChange = async (event, orderId) => {
    const newStatus = event.target.value;
    try {
      const response = await axios.post(
        `${url}/api/orders/status`,
        { orderId, status: newStatus },
        axiosConfig
      );

      if (response.data.success) {
        toast.success("Statut mis à jour !");
        await fetchAllOrders();
      } else {
        toast.error("Erreur lors de la mise à jour");
      }
    } catch (error) {
      console.error("Erreur statut :", error);
      toast.error(error.response?.data?.message || "Impossible de modifier le statut");
    }
  };

  // Supprimer une commande
  const removeOrder = async (orderId) => {
    if (window.confirm("Es-tu sûr de vouloir supprimer cette commande ?")) {
      try {
        const response = await axios.delete(
          `${url}/api/orders/${orderId}`,
          axiosConfig
        );
        if (response.data.success) {
          toast.success("Commande supprimée !");
          await fetchAllOrders();
        } else {
          toast.error("Erreur lors de la suppression");
        }
      } catch (error) {
        console.error("Erreur suppression :", error);
        toast.error(error.response?.data?.message || "Impossible de supprimer la commande");
      }
    }
  };

  useEffect(() => {
    fetchAllOrders();
  }, [fetchAllOrders]);

  if (loading) {
    return <p style={{ padding: "20px" }}>Chargement des commandes...</p>;
  }

  return (
    <div className="orders-page">
      <h3>Gestion des commandes</h3>

      <div className="orders-list">
        {/* En-tête / Légende du tableau */}
        <div className="order-table-format title">
          <b>Détails Commande</b>
          <b>Heure de commande</b>
          <b>Statut</b>
          <b>Action</b>
        </div>

        {orders.length === 0 ? (
          <p className="no-orders">Aucune commande enregistrée pour le moment.</p>
        ) : (
          orders.map((order) => (
            <div key={order._id} className="order-table-format">
              {/* Colonne 1 : Détails */}
              <div className="order-details">
                <p className="order-ticket">
                  Ticket N° : <span className="ticket-number">#{order.ticketNumber}</span>
                </p>
                <div className="order-items-inline">
                  {order.items &&
                    order.items.map((item, idx) => (
                      <span key={idx}>
                        {item.name} x {item.quantity} ({(item.price * item.quantity).toFixed(2)} €)
                        {idx < order.items.length - 1 ? ", " : ""}
                      </span>
                    ))}
                </div>
                <p className="order-total">
                  Total : <strong>{order.amount?.toFixed(2)} €</strong>
                </p>
              </div>

              {/* Colonne 2 : Heure */}
              <div className="order-time">
                {new Date(order.createdAt).toLocaleTimeString("fr-FR", {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </div>

              {/* Colonne 3 : Statut */}
              <div className="order-status-select">
                <select
                  id={`status-${order._id}`}
                  onChange={(e) => handleStatusChange(e, order._id)}
                  value={order.status}
                >
                  <option value="en préparation">En préparation</option>
                  <option value="prête">Prête</option>
                  <option value="récupérée">Récupérée</option>
                </select>
              </div>

              {/* Colonne 4 : Action */}
              <div className="delete-btn" onClick={() => removeOrder(order._id)}>
                ✕
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

Orders.propTypes = {
  url: PropTypes.string.isRequired,
  token: PropTypes.string,
};

export default Orders;