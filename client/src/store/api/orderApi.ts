import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const orderApi = createApi({
  reducerPath: 'orderApi',
  baseQuery: fetchBaseQuery({
    baseUrl: '/orders',
  }),
  tagTypes: ['Order'],
  endpoints: (builder) => ({
    getOrders: builder.query<any, void>({
      query: () => '',
    }),
    getOrderById: builder.query<any, string>({
      query: (id) => `/${id}`,
    }),
    createOrder: builder.mutation<any, any>({
      query: (data) => ({
        url: '',
        method: 'POST',
        body: data,
      }),
    }),
    createPaymentIntent: builder.mutation<any, any>({
      query: (data) => ({
        url: '/create-payment-intent',
        method: 'POST',
        body: data,
      }),
    }),
  }),
});

export const {
  useGetOrdersQuery,
  useGetOrderByIdQuery,
  useCreateOrderMutation,
  useCreatePaymentIntentMutation,
} = orderApi;
