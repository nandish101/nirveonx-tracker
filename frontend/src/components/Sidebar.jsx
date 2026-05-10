import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">
      <div className="logo">NirveonX</div>

      <Link to="/">Dashboard</Link>
      <Link to="/drivers">Drivers</Link>
      <Link to="/orders">Orders</Link>
      <Link to="/map">Live Map</Link>
    </div>
  );
}

export default Sidebar;