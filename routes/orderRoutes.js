const express = require("express");
const router = express.Router();
const Order = require("../models/Order");

/**
 * ✅ CREATE ORDER
 */
router.post("/", async (req, res) => {
  try {
    const { items, total, payment } = req.body;

    const order = new Order({
      items,
      total,
      payment,
      createdAt: new Date(),
    });

    await order.save();
    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: "Order creation failed", error });
  }
});

/**
 * ✅ GET ALL ORDERS
 */
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch orders" });
  }
});

/**
 * ✅ GET LATEST ORDER (for success page)
 */
router.get("/latest", async (req, res) => {
  try {
    const order = await Order.findOne().sort({ createdAt: -1 });
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch latest order" });
  }
});

/**
 * ✅ GET TOTAL REVENUE  🔥 THIS WAS MISSING
 */
router.get("/revenue", async (req, res) => {
  try {
    const orders = await Order.find();

    const revenue = orders.reduce(
      (sum, order) => sum + Number(order.total || 0),
      0
    );

    res.json({ revenue });
  } catch (error) {
    res.status(500).json({ message: "Failed to calculate revenue" });
  }
});

module.exports = router;

