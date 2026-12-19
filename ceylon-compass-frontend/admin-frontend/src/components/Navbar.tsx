import { FiBell, FiSearch, FiChevronDown } from "react-icons/fi";

interface NavbarProps {
  pageTitle: string;
}

function Navbar({ pageTitle }: NavbarProps) {
  return (
    <header className="admin-navbar">
      <div className="navbar-title">
        <h4>{pageTitle}</h4>
        <p>Welcome back! Manage your travel platform.</p>
      </div>

      <div className="navbar-actions">
        <div className="navbar-search">
          <FiSearch size={18} />
          <input type="text" placeholder="Search anything..." />
        </div>

        <button className="navbar-notification" aria-label="Notifications">
          <FiBell size={21} />
          <span className="notification-indicator"></span>
        </button>

        <div className="navbar-user">
          <div className="navbar-avatar">AD</div>

          <div className="navbar-user-info">
            <strong>Admin</strong>
            <small>Super Admin</small>
          </div>

          <FiChevronDown size={16} />
        </div>
      </div>
    </header>
  );
}

export default Navbar;
