import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import cookies from 'js-cookie';
export const adminApi = createApi({
  reducerPath: 'adminApi',
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_URL ? `${import.meta.env.VITE_API_URL}/admin` : 'http://localhost:5000/api/admin',
    credentials: 'include',
    prepareHeaders: (headers) => {
      const token = cookies.get('token');
      console.log("adminApi token:", token);
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ['Admin'],
  endpoints: (builder) => ({
    getDashboard: builder.query<any, void>({
      query: () => '/dashboard',
    }),
    getUsers: builder.query<any, void>({
      query: () => '/users',
    }),
    updateUserRole: builder.mutation<any, { id: string; role: string }>({
      query: ({ id, ...data }) => ({
        url: `/users/${id}/role`,
        method: 'PUT',
        body: data,
      }),
    }),
    deleteUser: builder.mutation<any, string>({
      query: (id) => ({
        url: `/users/${id}`,
        method: 'DELETE',
      }),
    }),
    getAllOrders: builder.query<any, void>({
      query: () => '/orders',
    }),
    updateOrderStatus: builder.mutation<any, { id: string; status: string }>({
      query: ({ id, ...data }) => ({
        url: `/orders/${id}/status`,
        method: 'PUT',
        body: data,
      }),
    }),
    // Product CRUD endpoints
    getAdminProducts: builder.query<any, { page?: number; limit?: number; search?: string; category?: string }>({
      query: (params) => ({
        url: '/products',
        params,
      }),
    }),
    createAdminProduct: builder.mutation<any, any>({
      query: (product) => ({
        url: '/products',
        method: 'POST',
        body: product,
      }),
    }),
    updateAdminProduct: builder.mutation<any, { id: string; product: any }>({
      query: ({ id, product }) => ({
        url: `/products/${id}`,
        method: 'PUT',
        body: product,
      }),
    }),
    deleteAdminProduct: builder.mutation<any, string>({
      query: (id) => ({
        url: `/products/${id}`,
        method: 'DELETE',
      }),
    }),
  }),
});

export const {
  useGetDashboardQuery,
  useGetUsersQuery,
  useUpdateUserRoleMutation,
  useDeleteUserMutation,
  useGetAllOrdersQuery,
  useUpdateOrderStatusMutation,
  useGetAdminProductsQuery,
  useCreateAdminProductMutation,
  useUpdateAdminProductMutation,
  useDeleteAdminProductMutation,
} = adminApi;
