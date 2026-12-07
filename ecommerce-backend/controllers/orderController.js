const Order = require('../models/Order');
const Product = require('../models/Product');

exports.createOrder = async (req, res, next) => {
  try {
    const { items, shippingAddress } = req.body;
    if (!Array.isArray(items) || items.length === 0 || !shippingAddress?.trim()) return res.status(400).json({ message: 'Cart items and shipping address are required' });
    const orderItems = [];
    let totalAmount = 0;
    for (const item of items) {
      const product = await Product.findById(item.productId);
      const quantity = Number(item.quantity);
      if (!product) return res.status(404).json({ message: `Product not found: ${item.productId}` });
      if (!Number.isInteger(quantity) || quantity < 1) return res.status(400).json({ message: 'Invalid item quantity' });
      if (product.stock < quantity) return res.status(400).json({ message: `${product.name} has insufficient stock` });
      orderItems.push({ product: product._id, name: product.name, price: product.price, quantity, image: product.image });
      totalAmount += product.price * quantity;
    }
    for (const item of items) await Product.findByIdAndUpdate(item.productId, { $inc: { stock: -Number(item.quantity) } });
    const order = await Order.create({ user: req.user._id, items: orderItems, shippingAddress, totalAmount });
    res.status(201).json({ message: 'Order placed successfully', order });
  } catch (error) { next(error); }
};

exports.getMyOrders = async (req, res, next) => {
  try { const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 }); res.json({ orders }); }
  catch (error) { next(error); }
};

exports.getAllOrders = async (req, res, next) => {
  try { const orders = await Order.find().populate('user', 'name email').sort({ createdAt: -1 }); res.json({ orders }); }
  catch (error) { next(error); }
};

exports.updateOrderStatus = async (req, res, next) => {
  try {
    const allowed = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
    if (!allowed.includes(req.body.status)) return res.status(400).json({ message: 'Invalid order status' });
    const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json({ message: 'Order status updated', order });
  } catch (error) { next(error); }
};
