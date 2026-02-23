import { Response } from 'express';
import { Op } from 'sequelize';
import User from '../models/User';
import Product from '../models/Product';
import Order from '../models/Order';
import Review from '../models/Review';
import { AuthRequest } from '../middleware/auth';

export const getUsers = async (req: AuthRequest, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const offset = (page - 1) * limit;
    const search = req.query.search as string || '';

    const where: any = {};
    if (search) {
      where[Op.or] = [
        { firstName: { [Op.iLike]: `%${search}%` } },
        { lastName: { [Op.iLike]: `%${search}%` } },
        { email: { [Op.iLike]: `%${search}%` } }
      ];
    }

    const { count, rows: users } = await User.findAndCountAll({
      where,
      limit,
      offset,
      attributes: { exclude: ['password', 'refreshToken'] },
      order: [['createdAt', 'DESC']],
    });

    const totalPages = Math.ceil(count / limit);

    return res.json({
      success: true,
      data: {
        users,
        pagination: {
          currentPage: page,
          totalPages,
          totalItems: count,
          itemsPerPage: limit,
        },
      },
    });
  } catch (error) {
    console.error('Get users error:', error);
   return res.status(500).json({ success: false, error: 'Server error' });
  }
};

export const getDashboardStats = async (req: AuthRequest, res: Response) => {
  try {
    console.log('Admin dashboard request received by user:', req.user?.email, 'Role:', req.user?.role);
    
    const totalUsers = await User.count();
    const totalProducts = await Product.count();
    const totalOrders = await Order.count();
    const totalRevenue = await Order.sum('totalAmount', {
      where: { paymentStatus: 'completed' }
    }) || 0;

    const recentOrders = await Order.findAll({
      limit: 5,
      order: [['createdAt', 'DESC']],
      include: [
        {
          model: User,
          attributes: ['id', 'firstName', 'lastName', 'email'],
        },
      ],
    });

    const topProducts = await Product.findAll({
      limit: 5,
      order: [['rating', 'DESC']],
    });

    const ordersByStatus = await Order.findAll({
      attributes: [
        'status',
        [Order.sequelize!.fn('COUNT', Order.sequelize!.col('id')), 'count']
      ],
      group: ['status'],
    });

   return res.json({
      success: true,
      data: {
        stats: {
          totalUsers,
          totalProducts,
          totalOrders,
          totalRevenue,
        },
        recentOrders,
        topProducts,
        ordersByStatus,
      },
    });
  } catch (error) {
    console.error('Get dashboard stats error:', error);
    return res.status(500).json({ success: false, error: 'Server error' });
  }
};

export const getOrders = async (req: AuthRequest, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const offset = (page - 1) * limit;
    const status = req.query.status as string || '';

    const where: any = {};
    if (status) {
      where.status = status;
    }

    const { count, rows: orders } = await Order.findAndCountAll({
      where,
      limit,
      offset,
      order: [['createdAt', 'DESC']],
      include: [
        {
          model: User,
          attributes: ['id', 'firstName', 'lastName', 'email'],
        },
      ],
    });

    const totalPages = Math.ceil(count / limit);

    return res.json({
      success: true,
      data: {
        orders,
        pagination: {
          currentPage: page,
          totalPages,
          totalItems: count,
          itemsPerPage: limit,
        },
      },
    });
  } catch (error) {
    console.error('Get orders error:', error);
    return res.status(500).json({ success: false, error: 'Server error' });
  }
};

export const updateUserRole = async (req: AuthRequest, res: Response) => {
  try {
    const { role } = req.body;
    const userId = req.params.id;

    if (!['user', 'admin'].includes(role)) {
      return res.status(400).json({ success: false, error: 'Invalid role' });
    }

    const user = await User.findByPk(userId);
    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    await user.update({ role });

    return res.json({ success: true, data: user });
  } catch (error) {
    console.error('Update user role error:', error);
    return res.status(500).json({ success: false, error: 'Server error' });
  }
};

export const deleteUser = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.params.id;

    const user = await User.findByPk(userId);
    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    await user.destroy();

    return res.json({ success: true, message: 'User deleted successfully' });
  } catch (error) {
    console.error('Delete user error:', error);
    return res.status(500).json({ success: false, error: 'Server error' });
  }
};

// Product CRUD functions for admin
export const getAdminProducts = async (req: AuthRequest, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const offset = (page - 1) * limit;
    const search = req.query.search as string || '';
    const category = req.query.category as string || '';

    const where: any = {};
    if (search) {
      where[Op.or] = [
        { title: { [Op.iLike]: `%${search}%` } },
        { description: { [Op.iLike]: `%${search}%` } }
      ];
    }
    if (category) {
      where.category = category;
    }

    const { count, rows: products } = await Product.findAndCountAll({
      where,
      limit,
      offset,
      order: [['createdAt', 'DESC']],
    });

    const totalPages = Math.ceil(count / limit);

    return res.json({
      success: true,
      data: {
        products,
        pagination: {
          currentPage: page,
          totalPages,
          totalItems: count,
          itemsPerPage: limit,
        },
      },
    });
  } catch (error) {
    console.error('Get admin products error:', error);
    return res.status(500).json({ success: false, error: 'Server error' });
  }
};

export const createAdminProduct = async (req: AuthRequest, res: Response) => {
  try {
    const {
      title,
      description,
      price,
      discountPrice,
      category,
      stock,
      images
    } = req.body;

    const product = await Product.create({
      title,
      description,
      price,
      discountPrice,
      category,
      stock,
      images,
      rating: 0
    });

    return res.status(201).json({ success: true, data: product });
  } catch (error) {
    console.error('Create admin product error:', error);
    return res.status(500).json({ success: false, error: 'Server error' });
  }
};

export const updateAdminProduct = async (req: AuthRequest, res: Response) => {
  try {
    const productId = req.params.id;
    const {
      title,
      description,
      price,
      discountPrice,
      category,
      stock,
      images
    } = req.body;

    const product = await Product.findByPk(productId);
    if (!product) {
      return res.status(404).json({ success: false, error: 'Product not found' });
    }

    await product.update({
      title,
      description,
      price,
      discountPrice,
      category,
      stock,
      images
    });

    return res.json({ success: true, data: product });
  } catch (error) {
    console.error('Update admin product error:', error);
    return res.status(500).json({ success: false, error: 'Server error' });
  }
};

export const deleteAdminProduct = async (req: AuthRequest, res: Response) => {
  try {
    const productId = req.params.id;

    const product = await Product.findByPk(productId);
    if (!product) {
      return res.status(404).json({ success: false, error: 'Product not found' });
    }

    await product.destroy();

    return res.json({ success: true, message: 'Product deleted successfully' });
  } catch (error) {
    console.error('Delete admin product error:', error);
    return res.status(500).json({ success: false, error: 'Server error' });
  }
};
