import "./App.css";
import { useState } from "react";
import Cookies from "js-cookie";
import Navbar from "./components/navbar/Navbar";
import Layout from "./components/layout/Layout"; // 👈 Import du Layout
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home/Home";
import Add from "./pages/Add/Add";
import List from "./pages/List/List";
import Categories from "./pages/Categories/Categories";
import Orders from "./pages/Orders/Orders";
import Login from "./pages/Login/Login";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";

axios.defaults.withCredentials = true;

function App() {
  const url = import.meta.env.VITE_REACT_APP_BASE_URL || "https://king-burger-back-end.onrender.com";

  const [token, setToken] = useState(Cookies.get("token") || null);
  const [userType, setUserType] = useState(localStorage.getItem("userType") || null);
  
  const [user, setUserData] = useState(() => {
    const savedUser = localStorage.getItem("userData");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const setUser = (newToken, type, userData = null) => {
    if (newToken) {
      Cookies.set("token", newToken, { expires: 7 });
      localStorage.setItem("userType", type);
      setToken(newToken);
      setUserType(type);
      if (userData) {
        localStorage.setItem("userData", JSON.stringify(userData));
        setUserData(userData);
      }
    } else {
      Cookies.remove("token");
      localStorage.removeItem("userType");
      localStorage.removeItem("userData");
      setToken(null);
      setUserType(null);
      setUserData(null);
    }
  };

  const setUserProfile = (newAvatarUrl) => {
    setUserData((prevUser) => {
      const updatedUser = {
        ...prevUser,
        account: {
          ...prevUser?.account,
          avatar: newAvatarUrl,
        },
      };
      localStorage.setItem("userData", JSON.stringify(updatedUser));
      return updatedUser;
    });
  };

  const isDemo = userType === "Demo";
  const isUserAdmin = isDemo || (userType && userType.toLowerCase() === "admin");
  const isAdminAuthenticated = Boolean(token && isUserAdmin);

  return (
    <Router>
      <ToastContainer position="top-right" autoClose={3000} />

      {!isAdminAuthenticated ? (
        <Routes>
          <Route path="/login" element={<Login url={url} setUser={setUser} />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      ) : (
        <div className="app">
          <Navbar 
            setUser={setUser} 
            user={user} 
            setUserProfile={setUserProfile} 
            url={url} 
          />
          <hr />
          {isDemo && (
            <p className="demo-banner">
              Mode démo : vous pouvez tout consulter, mais les modifications sont désactivées.
            </p>
          )}

          {/* 👈 Routes imbriquées sous Layout */}
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Home user={user} />} />
              <Route path="/add" element={<Add url={url} token={token} />} />
              <Route path="/list" element={<List url={url} token={token} />} />
              <Route path="/categories" element={<Categories url={url} token={token} />} />
              <Route path="/orders" element={<Orders url={url} token={token} />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </div>
      )}
    </Router>
  );
}

export default App;