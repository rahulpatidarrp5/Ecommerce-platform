import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Product, PaginatedResponse } from '../../types';

export const productApi = createApi({
  reducerPath: 'productApi',
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_URL ? `${import.meta.env.VITE_API_URL}/products` : 'http://localhost:5000/api/products',
  }),
  tagTypes: ['Product'],
  endpoints: (builder) => ({
    getProducts: builder.query<PaginatedResponse<Product>, {
      page?: number;
      limit?: number;
      search?: string;
      category?: string;
      minPrice?: string;
      maxPrice?: string;
      sortBy?: string;
      sortOrder?: string;
    }>({
      query: (params) => ({
        url: '',
        params,
      }),
    }),
    getProductById: builder.query<Product, { id: string | number }>({
      query: ({ id }) => `/${id}`,
    }),
    getCategories: builder.query<string[], void>({
      query: () => '/categories',
    }),
    addToCart: builder.mutation<void, { productId: number; quantity: number }>({
      query: (data) => ({
        url: '/cart',
        method: 'POST',
        body: data,
      }),
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetProductByIdQuery,
  useGetCategoriesQuery,
  useAddToCartMutation,
} = productApi;
