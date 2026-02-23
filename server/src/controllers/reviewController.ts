import { Response } from 'express';
import { Op } from 'sequelize';
import Review from '../models/Review';
import Product from '../models/Product';
import { reviewSchema } from '../utils/validation';
import { AuthRequest } from '../middleware/auth';

export const getReviews = async (req: AuthRequest, res: Response) => {
  try {
    const productId = req.query.productId as string;
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const offset = (page - 1) * limit;

    const where: any = {};
    if (productId) {
      where.productId = productId;
    }

    const { count, rows: reviews } = await Review.findAndCountAll({
      where,
      limit,
      offset,
      order: [['createdAt', 'DESC']],
      include: [
        {
          model: Product,
          attributes: ['id', 'title'],
        },
      ],
    });

    const totalPages = Math.ceil(count / limit);

    return res.json({
      success: true,
      data: {
        reviews,
        pagination: {
          currentPage: page,
          totalPages,
          totalItems: count,
          itemsPerPage: limit,
        },
      },
    });
  } catch (error) {
    console.error('Get reviews error:', error);
    return res.status(500).json({ success: false, error: 'Server error' });
  }
};

export const createReview = async (req: AuthRequest, res: Response) => {
  try {
    const { error } = reviewSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ success: false, error: error.details[0].message });
    }

    const { productId, rating, comment } = req.body;
    const userId = req.user!.id;

    const existingReview = await Review.findOne({
      where: { userId, productId },
    });

    if (existingReview) {
      return res.status(400).json({ success: false, error: 'You have already reviewed this product' });
    }

    const review = await Review.create({
      userId,
      productId,
      rating,
      comment,
    });

    const allReviews = await Review.findAll({
      where: { productId },
    });

    const averageRating = allReviews.reduce((sum, review) => sum + review.rating, 0) / allReviews.length;

    await Product.update(
      { rating: averageRating },
      { where: { id: productId } }
    );

    return res.status(201).json({ success: true, data: review });
  } catch (error) {
    console.error('Create review error:', error);
    return res.status(500).json({ success: false, error: 'Server error' });
  }
};

export const updateReview = async (req: AuthRequest, res: Response) => {
  try {
    const { rating, comment } = req.body;
    const userId = req.user!.id;
    const reviewId = req.params.id;

    const review = await Review.findOne({
      where: { id: reviewId, userId },
    });

    if (!review) {
      return res.status(404).json({ success: false, error: 'Review not found' });
    }

    await review.update({ rating, comment });

    const allReviews = await Review.findAll({
      where: { productId: review.productId },
    });

    const averageRating = allReviews.reduce((sum, review) => sum + review.rating, 0) / allReviews.length;

    await Product.update(
      { rating: averageRating },
      { where: { id: review.productId } }
    );

    return res.json({ success: true, data: review });
  } catch (error) {
    console.error('Update review error:', error);
    return res.status(500).json({ success: false, error: 'Server error' });
  }
};

export const deleteReview = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.id;
    const reviewId = req.params.id;

    const review = await Review.findOne({
      where: { id: reviewId, userId },
    });

    if (!review) {
      return res.status(404).json({ success: false, error: 'Review not found' });
    }

    const productId = review.productId;
    await review.destroy();

    const allReviews = await Review.findAll({
      where: { productId },
    });

    const averageRating = allReviews.length > 0 
      ? allReviews.reduce((sum, review) => sum + review.rating, 0) / allReviews.length
      : 0;

    await Product.update(
      { rating: averageRating },
      { where: { id: productId } }
    );

    return res.json({ success: true, message: 'Review deleted successfully' });
  } catch (error) {
    console.error('Delete review error:', error);
    return res.status(500).json({ success: false, error: 'Server error' });
  }
};
