import { useCallback, useEffect, useState } from "react";
import axios from "axios";

// Utilisées si l'API des catégories ne répond pas
const defaultCategories = [
  { _id: "burgers", slug: "burgers", name: "Burgers" },
  { _id: "drinks", slug: "drinks", name: "Boissons" },
  { _id: "sides", slug: "sides", name: "Accompagnements" },
];

const useCategories = (url) => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const refreshCategories = useCallback(async () => {
    try {
      const response = await axios.get(`${url}/api/categories`);
      setCategories(response.data.data);
      setHasError(false);
    } catch (error) {
      console.error("Erreur API catégories :", error);
      setCategories(defaultCategories);
      setHasError(true);
    } finally {
      setLoading(false);
    }
  }, [url]);

  useEffect(() => {
    refreshCategories();
  }, [refreshCategories]);

  return { categories, loading, hasError, refreshCategories };
};

export default useCategories;
