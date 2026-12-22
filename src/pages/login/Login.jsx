import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import axios from "axios";
import { toast } from "react-toastify";
import PropTypes from "prop-types";

// Compte public en lecture seule, destiné aux visiteurs
const DEMO_ACCOUNT = { email: "demo@king-burger.fr", password: "DemoBurger2026" };

const Login = ({ url, setUser }) => {
  const [data, setData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [serverIsWaking, setServerIsWaking] = useState(false);
  const navigate = useNavigate();

  // Réveille le serveur Render dès l'ouverture et prévient si c'est long
  useEffect(() => {
    const timer = setTimeout(() => setServerIsWaking(true), 3000);
    const stopWaiting = () => {
      clearTimeout(timer);
      setServerIsWaking(false);
    };
    axios.get(`${url}/api/products`).catch(() => {}).finally(stopWaiting);
    return () => clearTimeout(timer);
  }, [url]);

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

        // Filtre strict : administrateur, ou compte démo en lecture seule
        if (role === "Admin" || role === "Demo") {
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

        <div className="demo-box">
          <p className="demo-box-title">Accès démo (lecture seule)</p>
          <p>Email : {DEMO_ACCOUNT.email}</p>
          <p>Mot de passe : {DEMO_ACCOUNT.password}</p>
          <button type="button" onClick={() => setData(DEMO_ACCOUNT)}>
            Remplir avec ces identifiants
          </button>
        </div>

        {serverIsWaking && (
          <p className="server-notice" role="status">
            Le serveur démarre, cela peut prendre environ une minute…
          </p>
        )}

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