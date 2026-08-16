import { useLocation, Outlet } from "react-router-dom";
import Sidebar from "../sidebar/Sidebar";

const Layout = () => {
  const location = useLocation();

  // Masque la sidebar si le chemin est exactement "/"
  const hideSidebar = location.pathname === "/";

  return (
    <div className="app-content">
      {!hideSidebar && <Sidebar />}
      <div style={{ flex: 1 }}>
        <Outlet />
      </div>
    </div>
  );
};

export default Layout;