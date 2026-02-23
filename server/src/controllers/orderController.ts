import { Response } from 'express';
import { Op } from 'sequelize';
import Order from '../models/Order';
import Cart from '../models/Cart';
import Product from '../models/Product';
import { orderSchema } from '../utils/validation';
import { AuthRequest } from '../middleware/auth';
import stripe from 'stripe';

const stripeInstance = new stripe(process.env.STRIPE_SECRET_KEY!);

export const getOrders = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.id;
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const offset = (page - 1) * limit;

    const { count, rows: orders } = await Order.findAndCountAll({
      where: { userId },
      limit,
      offset,
      order: [['createdAt', 'DESC']],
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

export const getOrderById = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.id;
    const order = await Order.findOne({
      where: { id: req.params.id, userId },
    });

    if (!order) {
      return res.status(404).json({ success: false, error: 'Order not found' });
    }

    return res.json({ success: true, data: order });
  } catch (error) {
    console.error('Get order error:', error);
    return res.status(500).json({ success: false, error: 'Server error' });
  }
};

export const createOrder = async (req: AuthRequest, res: Response) => {
  try {
    const { error } = orderSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ success: false, error: error.details[0].message });
    }

    const { items, shippingAddress, paymentMethod } = req.body;
    const userId = req.user!.id;

    let totalAmount = 0;
    for (const item of items) {
      const product = await Product.findByPk(item.productId);
      if (!product) {
        return res.status(404).json({ success: false, error: `Product ${item.productId} not found` });
      }
      if (product.stock < item.quantity) {
        return res.status(400).json({ success: false, error: `Insufficient stock for product ${product.title}` });
      }
      const price = product.discountPrice || product.price;
      totalAmount += price * item.quantity;
    }

    const order = await Order.create({
      userId,
      items,
      totalAmount,
      shippingAddress,
      paymentMethod,
      paymentStatus: 'pending',
      status: 'pending'
    });

    for (const item of items) {
      await Product.decrement('stock', { where: { id: item.productId } });
    }

    await Cart.destroy({ where: { userId } });

    return res.status(201).json({ success: true, data: order });
  } catch (error) {
    console.error('Create order error:', error);
    return res.status(500).json({ success: false, error: 'Server error' });
  }
};

export const createPaymentIntent = async (req: AuthRequest, res: Response) => {
  try {
    const { amount } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ success: false, error: 'Invalid amount' });
    }

    const paymentIntent = await stripeInstance.paymentIntents.create({
      amount: Math.round(amount * 100),
      currency: 'usd',
      metadata: { userId: req.user!.id.toString() },
    });

    return res.json({
      success: true,
      data: {
        clientSecret: paymentIntent.client_secret,
      },
    });
  } catch (error) {
    console.error('Create payment intent error:', error);
    return res.status(500).json({ success: false, error: 'Server error' });
  }
};

export const updateOrderStatus = async (req: AuthRequest, res: Response) => {
  try {
    const { status } = req.body;
    const orderId = req.params.id;

    const order = await Order.findByPk(orderId);
    if (!order) {
      return res.status(404).json({ success: false, error: 'Order not found' });
    }

    await order.update({ status });

    return res.json({ success: true, data: order });
  } catch (error) {
    console.error('Update order status error:', error);
    return res.status(500).json({ success: false, error: 'Server error' });
  }
};
