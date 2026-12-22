import { useState, useEffect } from "react";
import PropTypes from "prop-types";
import "./Add.css";
import axios from "axios";
import { toast } from "react-toastify";
import useCategories from "../../hooks/useCategories";
import { assets } from "../../assets/admin_assets/assets";

const Add = ({ url, token }) => {
  const { categories } = useCategories(url);
  const [data, setData] = useState({
    name: "",
    price: "",
    category: "",
  });

  // Tant que rien n'est choisi, la première catégorie est sélectionnée
  const selectedCategory = data.category || categories[0]?.slug || "";

  const [image, setImage] = useState(null);

  // Libère la mémoire de l'URL d'aperçu lorsqu'on change d'image
  useEffect(() => {
    if (!image) return;
    const objectUrl = URL.createObjectURL(image);
    return () => URL.revokeObjectURL(objectUrl);
  }, [image]);

  const onChangeHandler = (event) => {
    const { name, value } = event.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    // Construction stricte du FormData conforme à ton API
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("price", Number(data.price));
    formData.append("category", selectedCategory);

    if (image) {
      formData.append("image", image);
    }

    try {
      const response = await axios.post(`${url}/api/products/add`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      if (response.data.success) {
        toast.success("Produit ajouté avec succès !");
        setData({ name: "", price: "", category: "" });
        setImage(null);
      } else {
        toast.error(response.data.message || "Erreur lors de l'ajout du produit");
      }
    } catch (error) {
      console.error("Erreur API :", error);
      toast.error(
        error.response?.data?.message || "Impossible d'ajouter le produit"
      );
    }
  };

  return (
    <div className="add">
      <form className="flex-col" onSubmit={onSubmitHandler}>
        <h2>Ajouter un produit</h2>

        <div className="add-img-upload flex-col">
          <p>Téléverser une image</p>
          <label htmlFor="image">
            <img
              src={
                image
                  ? URL.createObjectURL(image)
                  : assets?.upload_area || "https://placehold.co/120x90?text=Upload"
              }
              alt="Aperçu du produit"
            />
          </label>
          <input
            onChange={(e) => setImage(e.target.files[0] || null)}
            type="file"
            id="image"
            accept="image/*"
            hidden
          />
        </div>

        <div className="add-product-name flex-col">
          <p>Nom du produit</p>
          <input
            onChange={onChangeHandler}
            value={data.name}
            type="text"
            name="name"
            placeholder="Ex: Big King XXL"
            required
          />
        </div>

        <div className="add-category-price">
          <div className="add-category flex-col">
            <p>Catégorie</p>
            <select
              name="category"
              onChange={onChangeHandler}
              value={selectedCategory}
              required
            >
              {categories.map((category) => (
                <option key={category._id} value={category.slug}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div className="add-price flex-col">
            <p>Prix (€)</p>
            <input
              onChange={onChangeHandler}
              value={data.price}
              type="number"
              step="0.10"
              name="price"
              placeholder="8.50"
              required
            />
          </div>
        </div>

        <button type="submit" className="add-btn">
          Ajouter le produit
        </button>
      </form>
    </div>
  );
};

Add.propTypes = {
  url: PropTypes.string.isRequired,
  token: PropTypes.string.isRequired,
};

export default Add;