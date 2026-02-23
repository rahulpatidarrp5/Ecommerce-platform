'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert('products', [
      {
        title: 'Premium Wireless Headphones',
        description: 'High-quality wireless headphones with noise cancellation and premium sound quality. Perfect for music lovers and professionals.',
        price: 199.99,
        discountPrice: 149.99,
        category: 'Electronics',
        stock: 50,
        images: JSON.stringify([
          'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
          'https://images.unsplash.com/photo-1484704849700-f032de544e2e?w=500'
        ]),
        rating: 4.5,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: 'Organic Cotton T-Shirt',
        description: 'Comfortable and sustainable organic cotton t-shirt. Available in multiple colors and sizes.',
        price: 29.99,
        category: 'Clothing',
        stock: 100,
        images: JSON.stringify([
          'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500'
        ]),
        rating: 4.2,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: 'Smart Watch Pro',
        description: 'Advanced fitness tracking, heart rate monitoring, and smartphone integration in a sleek design.',
        price: 349.99,
        discountPrice: 299.99,
        category: 'Electronics',
        stock: 30,
        images: JSON.stringify([
          'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500'
        ]),
        rating: 4.7,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: 'Leather Backpack',
        description: 'Genuine leather backpack with multiple compartments. Perfect for work or travel.',
        price: 89.99,
        category: 'Accessories',
        stock: 25,
        images: JSON.stringify([
          'https://images.unsplash.com/photo-1553062407-98eeb52c6a4e4a?w=500'
        ]),
        rating: 4.3,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: 'Running Shoes',
        description: 'Professional running shoes with advanced cushioning and support for maximum comfort.',
        price: 129.99,
        discountPrice: 99.99,
        category: 'Sports',
        stock: 75,
        images: JSON.stringify([
          'https://images.unsplash.com/photo-1542291026-7eec4d0d717320b6dc89b727ff6b'
        ]),
        rating: 4.6,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: 'Coffee Maker Deluxe',
        description: 'Programmable coffee maker with thermal carafe and multiple brewing options.',
        price: 79.99,
        category: 'Home',
        stock: 40,
        images: JSON.stringify([
          'https://images.unsplash.com/photo-1495474456-092e57204f1e7226?w=500'
        ]),
        rating: 4.4,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: 'Yoga Mat Premium',
        description: 'Extra thick, non-slip yoga mat with carrying strap. Perfect for all yoga practices.',
        price: 39.99,
        category: 'Sports',
        stock: 60,
        images: JSON.stringify([
          'https://images.unsplash.com/photo-1545205597-3d9d02f29597?w=500'
        ]),
        rating: 4.1,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: 'Wireless Mouse',
        description: 'Ergonomic wireless mouse with precision tracking and long battery life.',
        price: 49.99,
        category: 'Electronics',
        stock: 80,
        images: JSON.stringify([
          'https://images.unsplash.com/photo-1527868871-7041f2a55e12?w=500'
        ]),
        rating: 4.0,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },
  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('products', null, {});
  }
};
