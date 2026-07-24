import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export interface Product {
  _id: string;
  name: string;
  category: string;
  calories: number;
  quantity: number;
  expiresAt: string;
  barcode?: string;
  source: 'manual' | 'scan' | 'barcode';
  status: 'in_stock' | 'consumed' | 'discarded';
}

export interface UserSettings {
  pushNotificationsEnabled: boolean;
  inAppNotificationsEnabled: boolean;
  expiryReminderDays: number;
}

export interface NotificationItem {
  _id: string;
  title: string;
  message: string;
  channel: 'in_app' | 'push';
  isRead: boolean;
  createdAt: string;
}

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_BASE_URL ?? '/api',
    prepareHeaders: (headers) => {
      const token = localStorage.getItem('accessToken');
      if (token) {
        headers.set('authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ['Health', 'Products', 'Subscriptions', 'Settings', 'Notifications'],
  endpoints: (builder) => ({
    getHealth: builder.query<{ status: string; service: string }, void>({
      query: () => '/health',
      providesTags: ['Health'],
    }),
    oauthLogin: builder.mutation<
      {
        accessToken: string;
        refreshToken: string;
      },
      {
        provider: 'google' | 'apple';
        idToken: string;
      }
    >({
      query: (body) => ({
        url: '/auth/oauth',
        method: 'POST',
        body,
      }),
    }),
    getProducts: builder.query<Product[], void>({
      query: () => '/products',
      providesTags: ['Products'],
    }),
    createProduct: builder.mutation<Product, Partial<Product> & { expiresAt: string }>({
      query: (body) => ({
        url: '/products',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Products'],
    }),
    updateProduct: builder.mutation<
      Product,
      { productId: string; payload: Partial<Product> & { expiresAt?: string } }
    >({
      query: ({ productId, payload }) => ({
        url: `/products/${productId}`,
        method: 'PATCH',
        body: payload,
      }),
      invalidatesTags: ['Products'],
    }),
    deleteProduct: builder.mutation<void, string>({
      query: (productId) => ({
        url: `/products/${productId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Products'],
    }),
    scanProduct: builder.mutation<
      {
        requiresReview: boolean;
        product: Product;
      },
      {
        imageMimeType: string;
        imageBase64: string;
        productHint?: string;
      }
    >({
      query: (body) => ({
        url: '/products/scan',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Products', 'Notifications'],
    }),
    barcodeScan: builder.mutation<
      {
        requiresReview: boolean;
        product: Product;
      },
      { barcode: string }
    >({
      query: (body) => ({
        url: '/products/barcode/scan',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Products', 'Notifications'],
    }),
    getSubscriptionStatus: builder.query<
      {
        enabled: boolean;
        plans: Array<{ title: string; monthlyPrice: number; features: string[] }>;
      },
      void
    >({
      query: () => '/subscriptions/status',
      providesTags: ['Subscriptions'],
    }),
    getUserSettings: builder.query<UserSettings, void>({
      query: () => '/users/settings',
      providesTags: ['Settings'],
    }),
    updateUserSettings: builder.mutation<UserSettings, Partial<UserSettings>>({
      query: (body) => ({
        url: '/users/settings',
        method: 'PATCH',
        body,
      }),
      invalidatesTags: ['Settings'],
    }),
    getNotifications: builder.query<NotificationItem[], void>({
      query: () => '/notifications',
      providesTags: ['Notifications'],
    }),
    markNotificationRead: builder.mutation<void, string>({
      query: (notificationId) => ({
        url: `/notifications/${notificationId}/read`,
        method: 'PATCH',
      }),
      invalidatesTags: ['Notifications'],
    }),
  }),
});

export const {
  useGetHealthQuery,
  useOauthLoginMutation,
  useGetProductsQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
  useScanProductMutation,
  useBarcodeScanMutation,
  useGetSubscriptionStatusQuery,
  useGetUserSettingsQuery,
  useUpdateUserSettingsMutation,
  useGetNotificationsQuery,
  useMarkNotificationReadMutation,
} = api;
