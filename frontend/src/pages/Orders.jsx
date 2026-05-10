
import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/orders")
      .then((res) => {
        setOrders(res.data);
      });
  }, []);

  return (
    <div className="layout">
      <Sidebar />

      <div className="content">
        <h1 className="page-title">Orders</h1>

        <div className="cards-grid">
          {orders.map((order) => (
            <div className="card" key={order._id}>
              <h3>{order.orderId}</h3>
              <p>Customer: {order.customer}</p>
              <p>Status: {order.status}</p>
              <p>Driver: {order.assignedDriver}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Orders;