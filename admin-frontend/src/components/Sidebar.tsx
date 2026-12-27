import { NavLink, useNavigate } from "react-router-dom";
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
  FiLock,
} from "react-icons/fi";
import { ADMIN_TOKEN_KEY } from "../services/adminAuthApi";

type AdminRole =
  | "SUPER_ADMIN"
  | "HOTEL_MANAGER"
  | "TRANSPORT_EMPLOYEE"
  | "ACTIVITY_MANAGER";

interface MenuItem {
  title: string;
  path: string;
  icon: React.ElementType;
  allowedRoles: AdminRole[];
}

const menuItems: MenuItem[] = [
  {
    title: "Dashboard",
    path: "/admin/dashboard",
    icon: FiGrid,
    allowedRoles: [
      "SUPER_ADMIN",
      "HOTEL_MANAGER",
      "TRANSPORT_EMPLOYEE",
      "ACTIVITY_MANAGER",
    ],
  },
  {
    title: "Users",
    path: "/admin/users",
    icon: FiUsers,
    allowedRoles: ["SUPER_ADMIN"],
  },
  {
    title: "Destinations",
    path: "/admin/destinations",
    icon: FiMapPin,
    allowedRoles: ["SUPER_ADMIN"],
  },
  {
    title: "Hotels",
    path: "/admin/hotels",
    icon: FiHome,
    allowedRoles: ["SUPER_ADMIN", "HOTEL_MANAGER"],
  },
  {
    title: "Activities",
    path: "/admin/activities",
    icon: FiActivity,
    allowedRoles: ["SUPER_ADMIN", "ACTIVITY_MANAGER"],
  },
  {
    title: "Transport",
    path: "/admin/transport",
    icon: FiTruck,
    allowedRoles: ["SUPER_ADMIN", "TRANSPORT_EMPLOYEE"],
  },
  {
    title: "Bookings",
    path: "/admin/bookings",
    icon: FiCalendar,
    allowedRoles: [
      "SUPER_ADMIN",
      "HOTEL_MANAGER",
      "TRANSPORT_EMPLOYEE",
      "ACTIVITY_MANAGER",
    ],
  },
  {
    title: "Payments",
    path: "/admin/payments",
    icon: FiCreditCard,
    allowedRoles: ["SUPER_ADMIN"],
  },
];

function getRoleLabel(role: string): string {
  switch (role) {
    case "SUPER_ADMIN":
      return "Super Admin";
    case "HOTEL_MANAGER":
      return "Hotel Manager";
    case "TRANSPORT_EMPLOYEE":
      return "Transport Employee";
    case "ACTIVITY_MANAGER":
      return "Activity Manager";
    default:
      return "Administrator";
  }
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "AD";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

function Sidebar() {
  const navigate = useNavigate();

  const userRole = (localStorage.getItem("userRole") ||
    "HOTEL_MANAGER") as AdminRole;
  const userName = localStorage.getItem("userName") || "Admin User";

  const handleLogout = () => {
    localStorage.removeItem(ADMIN_TOKEN_KEY);
    localStorage.removeItem("token");
    localStorage.removeItem("userRole");
    localStorage.removeItem("userName");
    localStorage.removeItem("ceyloncompass_admin_user");
    navigate("/login");
  };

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
          const isAllowed = item.allowedRoles.includes(userRole);

          if (!isAllowed) {
            return (
              <div
                key={item.path}
                className="sidebar-link disabled"
                aria-disabled="true"
                title="Not available for your role"
                style={{
                  opacity: 0.45,
                  cursor: "not-allowed",
                  pointerEvents: "none",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <span
                  style={{ display: "flex", alignItems: "center", gap: 10 }}
                >
                  <Icon size={19} />
                  <span>{item.title}</span>
                </span>
                <FiLock size={15} />
              </div>
            );
          }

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

        <button
          type="button"
          className="sidebar-link"
          disabled={userRole !== "SUPER_ADMIN"}
          style={
            userRole !== "SUPER_ADMIN"
              ? { opacity: 0.45, cursor: "not-allowed" }
              : undefined
          }
        >
          <FiSettings size={19} />
          <span>Settings</span>
        </button>

        <button
          type="button"
          onClick={handleLogout}
          className="sidebar-link logout-link"
        >
          <FiLogOut size={19} />
          <span>Logout</span>
        </button>

        <div className="sidebar-admin-profile">
          <div className="admin-avatar">{getInitials(userName)}</div>

          <div>
            <strong>{userName}</strong>
            <small>{getRoleLabel(userRole)}</small>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;

// import { NavLink } from "react-router-dom";
// import {
//   FiGrid,
//   FiUsers,
//   FiMapPin,
//   FiHome,
//   FiActivity,
//   FiTruck,
//   FiCalendar,
//   FiCreditCard,
//   FiSettings,
//   FiLogOut,
//   FiCompass,
// } from "react-icons/fi";

// interface MenuItem {
//   title: string;
//   path: string;
//   icon: React.ElementType;
// }

// const menuItems: MenuItem[] = [
//   { title: "Dashboard", path: "/admin/dashboard", icon: FiGrid },
//   { title: "Users", path: "/admin/users", icon: FiUsers },
//   { title: "Destinations", path: "/admin/destinations", icon: FiMapPin },
//   { title: "Hotels", path: "/admin/hotels", icon: FiHome },
//   { title: "Activities", path: "/admin/activities", icon: FiActivity },
//   { title: "Transport", path: "/admin/transport", icon: FiTruck },
//   { title: "Bookings", path: "/admin/bookings", icon: FiCalendar },
//   { title: "Payments", path: "/admin/payments", icon: FiCreditCard },
// ];

// function Sidebar() {
//   return (
//     <aside className="admin-sidebar">
//       <div className="sidebar-brand">
//         <div className="brand-logo">
//           <FiCompass size={25} />
//         </div>

//         <div>
//           <h5>Ceylon Compass</h5>
//           <span>ADMIN PANEL</span>
//         </div>
//       </div>

//       <div className="sidebar-section-title">MAIN MENU</div>

//       <nav className="sidebar-navigation">
//         {menuItems.map((item) => {
//           const Icon = item.icon;

//           return (
//             <NavLink
//               key={item.path}
//               to={item.path}
//               className={({ isActive }) =>
//                 `sidebar-link ${isActive ? "active" : ""}`
//               }
//             >
//               <Icon size={19} />
//               <span>{item.title}</span>
//             </NavLink>
//           );
//         })}
//       </nav>

//       <div className="sidebar-bottom">
//         <div className="sidebar-section-title">PREFERENCES</div>

//         <button className="sidebar-link">
//           <FiSettings size={19} />
//           <span>Settings</span>
//         </button>

//         <NavLink to="/login" className="sidebar-link logout-link">
//           <FiLogOut size={19} />
//           <span>Logout</span>
//         </NavLink>

//         <div className="sidebar-admin-profile">
//           <div className="admin-avatar">AD</div>

//           <div>
//             <strong>Admin User</strong>
//             <small>Administrator</small>
//           </div>
//         </div>
//       </div>
//     </aside>
//   );
// }

// export default Sidebar;
