require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./db");
const Order = require("./models/order");

const app = express();
connectDB();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

/* CREATE ORDER */
app.post("/api/orders", async (req, res) => {
  try {
    const order = new Order(req.body);
    await order.save();
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* GET ORDERS (ADMIN) */
app.get("/api/orders", async (req, res) => {
  const orders = await Order.find().sort({ createdAt: -1 });
  res.json(orders);
});

app.listen(process.env.PORT, () => {
  console.log("Server running on port " + process.env.PORT);
});
