import { NavLink } from "react-router-dom";
import {
  FiGrid,
  FiUsers,
  FiMapPin,
  FiHome,
  FiActivity,
  FiTruck,
  FiCalendar,
  FiCreditCard,
  FiSettings,
  FiLogOut,
  FiCompass,
} from "react-icons/fi";

interface MenuItem {
  title: string;
  path: string;
  icon: React.ElementType;
}

const menuItems: MenuItem[] = [
  { title: "Dashboard", path: "/admin/dashboard", icon: FiGrid },
  { title: "Users", path: "/admin/users", icon: FiUsers },
  { title: "Destinations", path: "/admin/destinations", icon: FiMapPin },
  { title: "Hotels", path: "/admin/hotels", icon: FiHome },
  { title: "Activities", path: "/admin/activities", icon: FiActivity },
  { title: "Transport", path: "/admin/transport", icon: FiTruck },
  { title: "Bookings", path: "/admin/bookings", icon: FiCalendar },
  { title: "Payments", path: "/admin/payments", icon: FiCreditCard },
];

function Sidebar() {
  return (
    <aside className="admin-sidebar">
      <div className="sidebar-brand">
        <div className="brand-logo">
          <FiCompass size={25} />
        </div>

        <div>
          <h5>Ceylon Compass</h5>
          <span>ADMIN PANEL</span>
        </div>
      </div>

      <div className="sidebar-section-title">MAIN MENU</div>

      <nav className="sidebar-navigation">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
            >
              <Icon size={19} />
              <span>{item.title}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-section-title">PREFERENCES</div>

        <button className="sidebar-link">
          <FiSettings size={19} />
          <span>Settings</span>
        </button>

        <NavLink to="/login" className="sidebar-link logout-link">
          <FiLogOut size={19} />
          <span>Logout</span>
        </NavLink>

        <div className="sidebar-admin-profile">
          <div className="admin-avatar">AD</div>

          <div>
            <strong>Admin User</strong>
            <small>Administrator</small>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
