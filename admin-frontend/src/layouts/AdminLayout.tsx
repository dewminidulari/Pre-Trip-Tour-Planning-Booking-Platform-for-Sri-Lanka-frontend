import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "../css/AdminLayout.css";

const pageTitles: Record<string, string> = {
  "/admin/dashboard": "Dashboard",
  "/admin/users": "Users Management",
  "/admin/destinations": "Destinations Management",
  "/admin/hotels": "Hotels Management",
  "/admin/activities": "Activities Management",
  "/admin/transport": "Transport Management",
  "/admin/bookings": "Bookings Management",
  "/admin/payments": "Payments Management",
};

function AdminLayout() {
  const location = useLocation();

  const pageTitle = pageTitles[location.pathname] || "Admin Panel";

  return (
    <div className="admin-layout">
      <Sidebar />

      <main className="admin-main">
        <Navbar pageTitle={pageTitle} />

        <div className="admin-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default AdminLayout;
