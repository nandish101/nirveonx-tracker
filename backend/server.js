const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

const connectDB = require("./config/db");

const driverRoutes = require("./routes/driverRoutes");
const orderRoutes = require("./routes/orderRoutes");
const aiRoutes = require("./routes/aiRoutes");

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/drivers", driverRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/ai", aiRoutes);

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

io.on("connection", (socket) => {
  console.log("User Connected");

  setInterval(() => {
    socket.emit("locationUpdate", {
      lat: 28.6139 + Math.random() * 0.01,
      lng: 77.2090 + Math.random() * 0.01,
    });
  }, 5000);
});

server.listen(5000, () => {
  console.log("Server Running on Port 5000");
});