import { useRef, useState } from "react";
import "./Navbar.css";
import { assets } from "../../assets/admin_assets/assets";
import PropTypes from "prop-types";
import Cookies from "js-cookie";
import axios from "axios";
import { toast } from "react-toastify";

const Navbar = ({ url, setUser, user, setUserProfile }) => {
  const fileInputRef = useRef(null);
  const [loading, setLoading] = useState(false);

  // Déconnexion
  const handleLogout = () => {
    Cookies.remove("token", { path: "/" });
    localStorage.removeItem("userType");
    if (typeof setUser === "function") {
      setUser(null, null);
    }
  };

  // Clic sur l'image -> Ouvre la sélection de fichier
  const handleImageClick = () => {
    fileInputRef.current.click();
  };

  // Upload de la nouvelle photo
  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);

    try {
      setLoading(true);
      const token = Cookies.get("token");
      const res = await axios.post(`${url}/api/user/upload-avatar`, formData, {
        headers: { 
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data" 
        },
        withCredentials: true
      });

      if (res.data.success && setUserProfile) {
        setUserProfile(res.data.imageUrl);
      }
    } catch (err) {
      console.error("Erreur lors du changement de photo :", err);
      toast.error(err.response?.data?.message || "Impossible de changer la photo");
    } finally {
      setLoading(false);
    }
  };

  // Suppression de la photo
  const handleRemoveImage = async (e) => {
    e.stopPropagation(); // Évite de réouvrir le sélecteur de fichier
    try {
      setLoading(true);
      const token = Cookies.get("token");
      const res = await axios.delete(`${url}/api/user/remove-avatar`, {
        headers: { Authorization: `Bearer ${token}` },
        withCredentials: true
      });

      if (res.data.success && setUserProfile) {
        setUserProfile(null);
      }
    } catch (err) {
      console.error("Erreur lors de la suppression de l'image :", err);
      toast.error(err.response?.data?.message || "Impossible de supprimer la photo");
    } finally {
      setLoading(false);
    }
  };

  // 1. Détection de l'avatar selon la structure du backend (Option B: String)
  const avatarUrl = user?.account?.avatar;

  // 2. Image à afficher : avatar Cloudinary ou image locale par défaut
  const currentAvatar = avatarUrl || assets.profile_image;

  return (
    <div className="navbar">
      <img className="logo" src={assets.logo} alt="KingBurger (démo)" />

      <div className="profile-wrapper">
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          style={{ display: "none" }} 
          accept="image/*"
        />

        <div className="profile-container" onClick={handleImageClick} title="Cliquer pour changer la photo">
          <img 
            className={`profile ${loading ? "loading" : ""}`} 
            src={currentAvatar} 
            alt="profile" 
          />
          {/* Bouton de suppression affiché seulement si un avatar existe */}
          {avatarUrl && (
            <button className="remove-avatar-btn" onClick={handleRemoveImage} title="Supprimer la photo">
              ✕
            </button>
          )}
        </div>
      </div>

      <button onClick={handleLogout} className="logout-btn">
        Déconnexion
      </button>
    </div>
  );
};

Navbar.propTypes = {
  url: PropTypes.string.isRequired,
  setUser: PropTypes.func.isRequired,
  user: PropTypes.object,
  setUserProfile: PropTypes.func,
};

export default Navbar;