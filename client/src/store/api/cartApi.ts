import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const cartApi = createApi({
  reducerPath: 'cartApi',
  baseQuery: fetchBaseQuery({
    baseUrl: '/cart',
  }),
  tagTypes: ['Cart'],
  endpoints: (builder) => ({
    getCart: builder.query<any, void>({
      query: () => '',
    }),
    addToCart: builder.mutation<any, { productId: number; quantity: number }>({
      query: (data) => ({
        url: '',
        method: 'POST',
        body: data,
      }),
    }),
    updateCartItem: builder.mutation<any, { id: string; quantity: number }>({
      query: ({ id, ...data }) => ({
        url: `/${id}`,
        method: 'PUT',
        body: data,
      }),
    }),
    removeFromCart: builder.mutation<any, string>({
      query: (id) => ({
        url: `/${id}`,
        method: 'DELETE',
      }),
    }),
    clearCart: builder.mutation<any, void>({
      query: () => ({
        url: '',
        method: 'DELETE',
      }),
    }),
  }),
});

export const {
  useGetCartQuery,
  useAddToCartMutation,
  useUpdateCartItemMutation,
  useRemoveFromCartMutation,
  useClearCartMutation,
} = cartApi;
