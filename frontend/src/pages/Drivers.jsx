import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";

function Drivers() {
  const [drivers, setDrivers] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/drivers")
      .then((res) => {
        setDrivers(res.data);
      });
  }, []);

  return (
    <div className="layout">
      <Sidebar />

      <div className="content">
        <h1 className="page-title">Drivers</h1>

        <div className="cards-grid">
          {drivers.map((driver) => (
            <div className="card" key={driver._id}>
              <h3>{driver.name}</h3>
              <p>Status: {driver.status}</p>
              <p>Latitude: {driver.lat}</p>
              <p>Longitude: {driver.lng}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Drivers;