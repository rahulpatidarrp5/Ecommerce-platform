import { Router } from 'express';
import {
  getUsers,
  getDashboardStats,
  getOrders,
  updateUserRole,
  deleteUser,
  getAdminProducts,
  createAdminProduct,
  updateAdminProduct,
  deleteAdminProduct,
} from '../controllers/adminController';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

router.use(authenticate);
router.use(authorize('admin'));

router.get('/dashboard', getDashboardStats);
router.get('/users', getUsers);
router.get('/orders', getOrders);
router.put('/users/:id/role', updateUserRole);
router.delete('/users/:id', deleteUser);

// Product CRUD routes
router.get('/products', getAdminProducts);
router.post('/products', createAdminProduct);
router.put('/products/:id', updateAdminProduct);
router.delete('/products/:id', deleteAdminProduct);

export default router;
