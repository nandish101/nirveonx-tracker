import Sidebar from "../components/Sidebar";

function Dashboard() {
  return (
    <div className="layout">
      <Sidebar />

      <div className="content">
        <h1 className="page-title">Fleet Dashboard</h1>

        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Drivers</h3>
            <h1>12</h1>
          </div>

          <div className="stat-card">
            <h3>Active Deliveries</h3>
            <h1>28</h1>
          </div>

          <div className="stat-card">
            <h3>Completed Orders</h3>
            <h1>145</h1>
          </div>

          <div className="stat-card">
            <h3>Pending Orders</h3>
            <h1>9</h1>
          </div>
        </div>

        <div className="cards-grid">
          <div className="card">
            <h3>Today's Performance</h3>
            <p>Delivery Success Rate: 92%</p>
            <p>Average Delivery Time: 34 mins</p>
          </div>

          <div className="card">
            <h3>System Status</h3>
            <p>All systems operational</p>
            <p>Tracking active</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;