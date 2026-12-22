import { FiUsers, FiCalendar, FiDollarSign, FiMapPin } from "react-icons/fi";
import LiveDateTimeBadge from "../components/LiveDateTimeBadge";
import "../css/Dashbord.css";

interface StatCardProps {
  title: string;
  value: string;
  icon: React.ElementType;
  color: string;
  percentage: string;
}

function StatCard({
  title,
  value,
  icon: Icon,
  color,
  percentage,
}: StatCardProps) {
  return (
    <div className="stat-card">
      <div className="stat-card-header">
        <span>{title}</span>

        <div className={`stat-icon ${color}`}>
          <Icon size={22} />
        </div>
      </div>

      <h3>{value}</h3>

      <p>
        <span className="stat-percentage">{percentage}</span> compared to last
        month
      </p>
    </div>
  );
}

function Dashboard() {
  return (
    <div>
      <div className="dashboard-heading">
        <div>
          <h3>Dashboard Overview</h3>
          <p>Here's what's happening with Ceylon Compass today.</p>
        </div>

        <LiveDateTimeBadge />
      </div>

      <div className="row g-4 mb-4">
        <div className="col-12 col-sm-6 col-xl-3">
          <StatCard
            title="Total Bookings"
            value="1,284"
            icon={FiCalendar}
            color="green"
            percentage="+12.5%"
          />
        </div>

        <div className="col-12 col-sm-6 col-xl-3">
          <StatCard
            title="Total Revenue"
            value="$48,250"
            icon={FiDollarSign}
            color="orange"
            percentage="+8.2%"
          />
        </div>

        <div className="col-12 col-sm-6 col-xl-3">
          <StatCard
            title="Total Users"
            value="856"
            icon={FiUsers}
            color="blue"
            percentage="+15.3%"
          />
        </div>

        <div className="col-12 col-sm-6 col-xl-3">
          <StatCard
            title="Destinations"
            value="24"
            icon={FiMapPin}
            color="purple"
            percentage="+4.0%"
          />
        </div>
      </div>

      <div className="row g-4">
        <div className="col-12 col-xl-8">
          <div className="dashboard-panel">
            <h5>Platform Overview</h5>
            <p>Booking and platform performance will appear here.</p>
            <div className="dashboard-placeholder">
              <FiCalendar size={42} />
              <span>Booking analytics chart</span>
            </div>
          </div>
        </div>

        <div className="col-12 col-xl-4">
          <div className="dashboard-panel">
            <h5>Recent Activity</h5>

            <div className="activity-item">
              <span className="activity-dot green-dot"></span>
              <div>
                <strong>New booking received</strong>
                <small>Galle destination</small>
              </div>
            </div>

            <div className="activity-item">
              <span className="activity-dot blue-dot"></span>
              <div>
                <strong>New user registered</strong>
                <small>New customer account</small>
              </div>
            </div>

            <div className="activity-item">
              <span className="activity-dot orange-dot"></span>
              <div>
                <strong>Payment received</strong>
                <small>Booking payment update</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
