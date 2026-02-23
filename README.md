# E-commerce Web Application

A production-ready, scalable e-commerce web application built with modern technologies.

## Tech Stack

### Backend
- **Node.js + Express.js** with TypeScript
- **PostgreSQL** with Sequelize ORM
- **JWT Authentication** with refresh tokens
- **Stripe** for payment processing
- **Multer** for file uploads
- **Bcrypt** for password hashing

### Frontend
- **React.js** with TypeScript
- **Vite** for build tooling
- **Tailwind CSS** for styling
- **React Router DOM** for routing
- **Redux Toolkit** with RTK Query for state management
- **React Hook Form** with Zod validation
- **Axios** for API calls

## Features

### Authentication
- User registration and login
- JWT access and refresh tokens
- Role-based access control (Admin/User)
- Protected routes
- Password hashing with bcrypt

### Products
- CRUD operations for products (Admin only)
- Product listing with pagination
- Advanced search and filtering
- Category-based browsing
- Product ratings and reviews
- Image uploads

### Shopping Cart
- Add/remove items
- Update quantities
- Persistent cart storage
- Real-time cart synchronization

### Orders
- Checkout process
- Stripe payment integration
- Order history
- Order status tracking
- Shipping address management

### Reviews
- Product ratings (1-5 stars)
- User reviews
- Average rating calculation
- Review management

### Admin Dashboard
- User management
- Product management
- Order management
- Sales analytics
- Revenue tracking

## Project Structure

```
ecommerce-website/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── store/         # Redux store
│   │   ├── services/      # API services
│   │   ├── hooks/         # Custom hooks
│   │   ├── utils/         # Utility functions
│   │   └── types/         # TypeScript types
│   ├── public/
│   └── package.json
├── server/                # Node.js backend
│   ├── src/
│   │   ├── controllers/  # Route controllers
│   │   ├── services/      # Business logic
│   │   ├── models/        # Sequelize models
│   │   ├── routes/        # API routes
│   │   ├── middleware/    # Express middleware
│   │   ├── utils/         # Utility functions
│   │   ├── config/        # Configuration files
│   │   ├── migrations/    # DB migrations
│   │   └── seeders/       # DB seeders
│   └── package.json
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- PostgreSQL
- npm or yarn

### Backend Setup

1. **Navigate to server directory:**
   ```bash
   cd server
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` with your configuration:
   ```env
   PORT=5000
   NODE_ENV=development
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=ecommerce
   DB_USER=postgres
   DB_PASSWORD=your_password
   JWT_SECRET=your_jwt_secret
   JWT_REFRESH_SECRET=your_refresh_secret
   STRIPE_SECRET_KEY=sk_test_your_stripe_key
   ```

4. **Set up database:**
   ```bash
   # Create PostgreSQL database
   createdb ecommerce
   
   # Run migrations
   npm run migrate
   
   # Run seeders (optional)
   npm run seed
   ```

5. **Start the server:**
   ```bash
   npm run dev
   ```

   The server will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to client directory:**
   ```bash
   cd client
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` with your configuration:
   ```env
   VITE_API_URL=http://localhost:5000/api
   VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_key
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

   The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh-token` - Refresh access token
- `POST /api/auth/logout` - User logout

### Products
- `GET /api/products` - Get products with pagination and filters
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)
- `GET /api/products/categories` - Get categories

### Cart
- `GET /api/cart` - Get user cart
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/:id` - Update cart item
- `DELETE /api/cart/:id` - Remove item from cart
- `DELETE /api/cart` - Clear cart

### Orders
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get single order
- `POST /api/orders` - Create order
- `POST /api/orders/create-payment-intent` - Create Stripe payment intent

### Reviews
- `GET /api/reviews` - Get reviews (with optional product filter)
- `POST /api/reviews` - Create review
- `PUT /api/reviews/:id` - Update review
- `DELETE /api/reviews/:id` - Delete review

### Admin
- `GET /api/admin/dashboard` - Get dashboard stats
- `GET /api/admin/users` - Get users (Admin)
- `PUT /api/admin/users/:id/role` - Update user role (Admin)
- `DELETE /api/admin/users/:id` - Delete user (Admin)
- `GET /api/admin/orders` - Get all orders (Admin)

## Database Schema

### Users
- id, firstName, lastName, email, password, phone, role, refreshToken
- Roles: 'user', 'admin'

### Products
- id, title, description, price, discountPrice, category, stock, images, rating
- JSON field for images array
- Decimal fields for pricing

### Cart
- id, userId, productId, quantity
- Foreign keys to users and products

### Orders
- id, userId, items, totalAmount, status, shippingAddress, paymentMethod, paymentStatus, paymentId
- JSON fields for items and shippingAddress
- Enum fields for status and paymentStatus

### Reviews
- id, userId, productId, rating, comment
- Foreign keys to users and products
- Decimal field for rating (1-5)

## Environment Variables

### Backend (.env)
```env
# Server
PORT=5000
NODE_ENV=development

# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=ecommerce
DB_USER=postgres
DB_PASSWORD=your_password

# JWT
JWT_SECRET=your_super_secret_jwt_key
JWT_REFRESH_SECRET=your_super_secret_refresh_key
JWT_EXPIRE=15m
JWT_REFRESH_EXPIRE=7d

# Stripe
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key

# Frontend URL
FRONTEND_URL=http://localhost:3000
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
```

## Scripts

### Backend
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm start           # Start production server
npm run migrate      # Run database migrations
npm run seed         # Run database seeders
npm run migrate:undo # Undo last migration
npm run seed:undo   # Undo all seeders
```

### Frontend
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

## Default Users

After running seeders, you can login with:

**Admin User:**
- Email: admin@ecommerce.com
- Password: password123

**Regular Users:**
- Email: john@ecommerce.com
- Password: password123
- Email: jane@ecommerce.com
- Password: password123

## Production Deployment

### Backend
1. Set `NODE_ENV=production`
2. Use a production PostgreSQL database
3. Configure proper CORS origins
4. Use environment variables for secrets
5. Set up proper logging and monitoring

### Frontend
1. Build the application: `npm run build`
2. Deploy the `dist` folder to your hosting service
3. Set up proper environment variables
4. Configure routing for SPA (if needed)

## Security Features

- JWT token authentication with refresh tokens
- Password hashing with bcrypt
- CORS configuration
- Rate limiting
- Input validation with Joi/Zod
- SQL injection prevention with Sequelize
- XSS protection with Helmet
- File upload validation

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.
