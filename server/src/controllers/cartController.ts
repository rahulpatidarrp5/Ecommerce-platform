import { Response } from 'express';
import { Op } from 'sequelize';
import Cart from '../models/Cart';
import Product from '../models/Product';
import { cartItemSchema } from '../utils/validation';
import { AuthRequest } from '../middleware/auth';

export const getCart = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.id;

    const cartItems = await Cart.findAll({
      where: { userId },
      include: [
        {
          model: Product,
          as: 'Product',
          attributes: ['id', 'title', 'price', 'discountPrice', 'images', 'stock'],
        },
      ],
    });

    const totalAmount = cartItems.reduce((total, item) => {
      const product = item.get('Product') as any;
      const price = product.discountPrice || product.price;
      return total + price * item.quantity;
    }, 0);

    return res.json({
      success: true,
      data: {
        items: cartItems,
        totalAmount,
      },
    });
  } catch (error) {
    console.error('Get cart error:', error);
    return res.status(500).json({ success: false, error: 'Server error' });
  }
};

export const addToCart = async (req: AuthRequest, res: Response) => {
  try {
    const { error } = cartItemSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ success: false, error: error.details[0].message });
    }

    const { productId, quantity } = req.body;
    const userId = req.user!.id;

    const product = await Product.findByPk(productId);
    if (!product) {
      return res.status(404).json({ success: false, error: 'Product not found' });
    }

    if (product.stock < quantity) {
      return res.status(400).json({ success: false, error: 'Insufficient stock' });
    }

    const existingCartItem = await Cart.findOne({
      where: { userId, productId },
    });

    if (existingCartItem) {
      const newQuantity = existingCartItem.quantity + quantity;
      if (product.stock < newQuantity) {
        return res.status(400).json({ success: false, error: 'Insufficient stock' });
      }
      await existingCartItem.update({ quantity: newQuantity });
    } else {
      await Cart.create({ userId, productId, quantity });
    }

    return res.status(201).json({ success: true, message: 'Item added to cart' });
  } catch (error) {
    console.error('Add to cart error:', error);
    return res.status(500).json({ success: false, error: 'Server error' });
  }
};

export const updateCartItem = async (req: AuthRequest, res: Response) => {
  try {
    const { error } = cartItemSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ success: false, error: error.details[0].message });
    }

    const { quantity } = req.body;
    const userId = req.user!.id;
    const cartItemId = req.params.id;

    const cartItem = await Cart.findOne({
      where: { id: cartItemId, userId },
      include: [{ model: Product, as: 'Product' }],
    });

    if (!cartItem) {
      return res.status(404).json({ success: false, error: 'Cart item not found' });
    }

    const product = cartItem.get('Product') as any;
    if (product.stock < quantity) {
      return res.status(400).json({ success: false, error: 'Insufficient stock' });
    }

    await cartItem.update({ quantity });
    return res.json({ success: true, message: 'Cart item updated' });
  } catch (error) {
    console.error('Update cart item error:', error);
    return res.status(500).json({ success: false, error: 'Server error' });
  }
};

export const removeFromCart = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.id;
    const cartItemId = req.params.id;

    const cartItem = await Cart.findOne({
      where: { id: cartItemId, userId },
    });

    if (!cartItem) {
      return res.status(404).json({ success: false, error: 'Cart item not found' });
    }

    await cartItem.destroy();

    return res.json({ success: true, message: 'Item removed from cart' });
  } catch (error) {
    console.error('Remove from cart error:', error);
    return res.status(500).json({ success: false, error: 'Server error' });
  }
};

export const clearCart = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.id;

    await Cart.destroy({
      where: { userId },
    });

    return res.json({ success: true, message: 'Cart cleared' });
  } catch (error) {
    console.error('Clear cart error:', error);
    return res.status(500).json({ success: false, error: 'Server error' });
  }
};
