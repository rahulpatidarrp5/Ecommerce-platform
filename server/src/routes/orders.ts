import { Router } from 'express';
import {
  getOrders,
  getOrderById,
  createOrder,
  createPaymentIntent,
  updateOrderStatus,
} from '../controllers/orderController';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

router.use(authenticate);

router.get('/', getOrders);
router.get('/:id', getOrderById);
router.post('/', createOrder);
router.post('/create-payment-intent', createPaymentIntent);
router.put('/:id/status', authorize('admin'), updateOrderStatus);

export default router;
