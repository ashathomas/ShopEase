const router = require('express').Router();
const controller = require('../controllers/orderController');
const { protect, adminOnly } = require('../middleware/authMiddleware');
router.post('/', protect, controller.createOrder);
router.get('/my', protect, controller.getMyOrders);
router.get('/', protect, adminOnly, controller.getAllOrders);
router.patch('/:id/status', protect, adminOnly, controller.updateOrderStatus);
module.exports = router;
