import "./App.css";
import { useState } from "react";
import Cookies from "js-cookie";
import Navbar from "./components/navbar/Navbar";
import Layout from "./components/layout/Layout"; // 👈 Import du Layout
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/home/Home";
import Add from "./pages/add/Add";
import List from "./pages/list/List";
import Orders from "./pages/Orders/Orders";
import Login from "./pages/login/Login";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";

axios.defaults.withCredentials = true;

function App() {
  const url = import.meta.env.VITE_REACT_APP_BASE_URL || "https://burgerking-back-end.onrender.com";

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

  const isUserAdmin = userType && userType.toLowerCase() === "admin";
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

          {/* 👈 Routes imbriquées sous Layout */}
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Home user={user} />} />
              <Route path="/add" element={<Add url={url} token={token} />} />
              <Route path="/list" element={<List url={url} token={token} />} />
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