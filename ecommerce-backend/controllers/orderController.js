const Order = require('../models/order');
const createOrder = async (req, res) => {
  try {
    const { orderItems, totalPrice, shippingAddress } = req.body;

    if (!orderItems || orderItems.length === 0) {
      return res.status(400).json({ message: 'No order items provided' });
    }

    const order = new Order({
      user: req.user ? req.user._id : null,
      orderItems,
      totalPrice,
      shippingAddress,
    });

    const createdOrder = await order.save();
    res.status(201).json(createdOrder);
  }catch (error) {
  console.error("ORDER ERROR:", error);
  res.status(500).json({
    message: 'Server Error',
    error: error.message });
}
};
const getOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id });
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createOrder, getOrders };