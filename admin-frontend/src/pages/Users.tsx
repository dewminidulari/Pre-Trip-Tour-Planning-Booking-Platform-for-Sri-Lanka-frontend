import { useState } from "react";
import {
  FiSearch,
  FiEye,
  FiShield,
  FiUsers,
  FiUserCheck,
  FiUserPlus,
} from "react-icons/fi";
import "../css/Users.css";

interface UserRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: "USER" | "EMPLOYEE" | "ADMIN";
  status: "Active" | "Pending" | "Blocked";
  joinedDate: string;
  extra: string; // Bookings count for User / Position for Employee
}

const sampleUsers: UserRecord[] = [
  {
    id: "USR-101",
    name: "Nimal Perera",
    email: "nimal@example.com",
    phone: "+94 77 123 4567",
    role: "USER",
    status: "Active",
    joinedDate: "2026-12-20",
    extra: "4 Bookings",
  },
  {
    id: "EMP-201",
    name: "Kasuni Silva",
    email: "kasuni@ceyloncompass.lk",
    phone: "+94 71 987 6543",
    role: "EMPLOYEE",
    status: "Pending",
    joinedDate: "2026-12-25",
    extra: "Tour Coordinator",
  },
  {
    id: "USR-102",
    name: "John Smith",
    email: "john.smith@example.com",
    phone: "+44 7700 900077",
    role: "USER",
    status: "Active",
    joinedDate: "2026-12-24",
    extra: "1 Booking",
  },
];

function Users() {
  const [activeTab, setActiveTab] = useState<"ALL" | "USER" | "EMPLOYEE">(
    "ALL",
  );
  const [searchTerm, setSearchTerm] = useState("");

  const filteredData = sampleUsers.filter((item) => {
    const matchesTab =
      activeTab === "ALL" ||
      (activeTab === "USER" && item.role === "USER") ||
      (activeTab === "EMPLOYEE" &&
        (item.role === "EMPLOYEE" || item.role === "ADMIN"));

    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.email.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesTab && matchesSearch;
  });

  return (
    <div className="users-page">
      {/* Header */}
      <div className="users-header">
        <div>
          <h3>Users Management</h3>
          <p>Manage registered Traveller and employees on Ceylon Compass.</p>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="row g-3 mb-4">
        <div className="col-12 col-sm-6 col-xl-4">
          <div className="users-stat-card">
            <div className="users-stat-icon green">
              <FiUsers size={20} />
            </div>
            <div>
              <span>Total Traveller</span>
              <h4>856</h4>
            </div>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-xl-4">
          <div className="users-stat-card">
            <div className="users-stat-icon yellow">
              <FiShield size={20} />
            </div>
            <div>
              <span>Employees</span>
              <h4>18</h4>
            </div>
          </div>
        </div>
        <div className="col-12 col-sm-6 col-xl-4">
          <div className="users-stat-card">
            <div className="users-stat-icon lime">
              <FiUserPlus size={20} />
            </div>
            <div>
              <span>Pending Approvals</span>
              <h4>3</h4>
            </div>
          </div>
        </div>
      </div>

      {/* Table Panel */}
      <div className="users-panel">
        {/* Tabs & Search */}
        <div className="users-toolbar">
          <div className="users-tabs">
            <button
              className={`tab-btn ${activeTab === "ALL" ? "active" : ""}`}
              onClick={() => setActiveTab("ALL")}
            >
              All
            </button>
            <button
              className={`tab-btn ${activeTab === "USER" ? "active" : ""}`}
              onClick={() => setActiveTab("USER")}
            >
              Traveller
            </button>
            <button
              className={`tab-btn ${activeTab === "EMPLOYEE" ? "active" : ""}`}
              onClick={() => setActiveTab("EMPLOYEE")}
            >
              Employees
            </button>
          </div>

          <div className="users-search">
            <FiSearch size={16} />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Table */}
        <div className="table-responsive">
          <table className="users-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Contact</th>
                <th>Role</th>
                <th>{activeTab === "EMPLOYEE" ? "Position" : "Info"}</th>
                <th>Joined Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((person) => (
                <tr key={person.id}>
                  <td className="id-cell">{person.id}</td>
                  <td>
                    <div className="user-name-cell">
                      <div className="user-mini-avatar">
                        {person.name.charAt(0)}
                      </div>
                      <strong>{person.name}</strong>
                    </div>
                  </td>
                  <td>
                    <div className="contact-cell">
                      <span>{person.email}</span>
                      <small>{person.phone}</small>
                    </div>
                  </td>
                  <td>
                    <span className={`role-badge ${person.role.toLowerCase()}`}>
                      {person.role}
                    </span>
                  </td>
                  <td>{person.extra}</td>
                  <td>{person.joinedDate}</td>
                  <td>
                    <span
                      className={`status-badge ${person.status.toLowerCase()}`}
                    >
                      {person.status}
                    </span>
                  </td>
                  <td>
                    <button className="action-btn view" title="View Details">
                      <FiEye size={16} />
                    </button>
                    {person.status === "Pending" && (
                      <button
                        className="action-btn approve"
                        title="Approve Employee"
                      >
                        <FiUserCheck size={16} />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Users;
