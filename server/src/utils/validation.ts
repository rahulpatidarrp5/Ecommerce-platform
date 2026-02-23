import Joi from 'joi';

export const registerSchema = Joi.object({
  firstName: Joi.string().required().min(2).max(50),
  lastName: Joi.string().required().min(2).max(50),
  email: Joi.string().required().email(),
  password: Joi.string().required().min(6),
  phone: Joi.string().optional(),
  role: Joi.string().valid('user', 'admin').default('user')
});

export const loginSchema = Joi.object({
  email: Joi.string().required().email(),
  password: Joi.string().required()
});

export const productSchema = Joi.object({
  title: Joi.string().required().min(3).max(200),
  description: Joi.string().required().min(10),
  price: Joi.number().required().min(0),
  discountPrice: Joi.number().optional().min(0),
  category: Joi.string().required(),
  stock: Joi.number().required().min(0),
  images: Joi.array().items(Joi.string()).optional(),
  rating: Joi.number().optional().min(0).max(5)
});

export const cartItemSchema = Joi.object({
  productId: Joi.number().required(),
  quantity: Joi.number().required().min(1)
});

export const orderSchema = Joi.object({
  items: Joi.array().items(
    Joi.object({
      productId: Joi.number().required(),
      quantity: Joi.number().required().min(1),
      price: Joi.number().required().min(0)
    })
  ).required(),
  shippingAddress: Joi.object({
    street: Joi.string().required(),
    city: Joi.string().required(),
    state: Joi.string().required(),
    zipCode: Joi.string().required(),
    country: Joi.string().required()
  }).required(),
  paymentMethod: Joi.string().valid('stripe').required()
});

export const reviewSchema = Joi.object({
  productId: Joi.number().required(),
  rating: Joi.number().required().min(1).max(5),
  comment: Joi.string().required().min(10).max(1000)
});
