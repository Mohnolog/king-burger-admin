import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import axios from "axios";
import { toast } from "react-toastify";
import PropTypes from "prop-types";

const Login = ({ url, setUser }) => {
  const [data, setData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onChangeHandler = (event) => {
    const { name, value } = event.target;
    setData((prevData) => ({ ...prevData, [name]: value }));
  };

  const onLogin = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post(`${url}/api/user/login`, data);

      if (response.data && response.data.token) {
        // Extraction flexible du rôle (userType ou role)
        const role = response.data.userType || response.data.role || "User";

        // Filtre strict : Seul un administrateur peut entrer
        if (role === "Admin") {
          toast.success("Connexion Administration réussie !");
          
          // Mise à jour de l'état global
          setUser(response.data.token, role, { account: response.data.account });

          // Redirection vers le tableau de bord Admin
          navigate("/orders"); 
        } else {
          toast.error("Accès refusé : Ce compte n'a pas les privilèges Administrateur.");
        }
      } else {
        toast.error(response.data.message || "Réponse du serveur invalide");
      }
    } catch (error) {
      console.error("Erreur de connexion Admin :", error);
      toast.error(
        error.response?.data?.message || "Erreur lors de la connexion au serveur"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <form onSubmit={onLogin} className="login-form">
        <h2>Espace Administration</h2>

        <div className="input-group">
          <label htmlFor="email">Adresse Email Admin</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Ex: admin@example.com"
            value={data.email}
            onChange={onChangeHandler}
            required
          />
        </div>

        <div className="input-group">
          <label htmlFor="password">Mot de passe</label>
          <input
            id="password"
            name="password"
            type="password"
            placeholder="••••••••"
            value={data.password}
            onChange={onChangeHandler}
            required
          />
        </div>

        <button type="submit" disabled={loading} className="login-btn">
          {loading ? "Connexion..." : "Se connecter au Back-Office"}
        </button>
      </form>
    </div>
  );
};

Login.propTypes = {
  url: PropTypes.string.isRequired,
  setUser: PropTypes.func.isRequired,
};

export default Login;