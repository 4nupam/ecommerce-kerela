import axios, {
  AxiosError,
  type AxiosInstance,
  type AxiosRequestConfig,
  type InternalAxiosRequestConfig,
} from 'axios';
import type { ApiError } from '@/types';
import { API_BASE_URL, API_TIMEOUT_MS } from '@/utils/constants';

export const http: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT_MS,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

export function isApiError(error: unknown): error is ApiError {
  return (
    typeof error === 'object' &&
    error !== null &&
    'message' in error &&
    'isNetworkError' in error &&
    'isTimeout' in error &&
    'isCanceled' in error
  );
}

export function normalizeApiError(error: unknown): ApiError {
  if (isApiError(error)) {
    return error;
  }

  if (axios.isCancel(error)) {
    return {
      message: 'Request was canceled.',
      isNetworkError: false,
      isTimeout: false,
      isCanceled: true,
    };
  }

  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<{ message?: string; error?: string }>;
    const isTimeout =
      axiosError.code === 'ECONNABORTED' ||
      axiosError.code === 'ETIMEDOUT' ||
      axiosError.message.toLowerCase().includes('timeout');
    const isCanceled = axiosError.code === 'ERR_CANCELED';
    const isNetworkError = !axiosError.response && !isTimeout && !isCanceled;
    const status = axiosError.response?.status;
    const serverMessage = axiosError.response?.data?.message || axiosError.response?.data?.error;

    let message = serverMessage || 'Unable to complete the request. Please try again.';

    if (isCanceled) {
      message = 'Request was canceled.';
    } else if (isTimeout) {
      message = 'The request timed out. Please check your connection and try again.';
    } else if (isNetworkError) {
      message = 'Network error. Please check your internet connection.';
    } else if (status === 404) {
      message = serverMessage || 'The requested resource was not found.';
    } else if (status === 429) {
      message = 'Too many requests. Please wait a moment and try again.';
    } else if (status !== undefined && status >= 500) {
      message = 'The server is temporarily unavailable. Please try again later.';
    }

    return {
      message,
      status,
      code: axiosError.code,
      isNetworkError,
      isTimeout,
      isCanceled,
    };
  }

  if (error instanceof Error) {
    return {
      message: error.message || 'An unexpected error occurred.',
      isNetworkError: false,
      isTimeout: false,
      isCanceled: false,
    };
  }

  return {
    message: 'An unexpected error occurred.',
    isNetworkError: false,
    isTimeout: false,
    isCanceled: false,
  };
}

http.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    config.headers.set('Accept', 'application/json');
    return config;
  },
  (error: unknown) => Promise.reject(normalizeApiError(error)),
);

http.interceptors.response.use(
  (response) => response,
  (error: unknown) => Promise.reject(normalizeApiError(error)),
);

export const apiClient = {
  async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await http.get<T>(url, config);
    return response.data;
  },

  async post<T, TPayload = unknown>(
    url: string,
    payload?: TPayload,
    config?: AxiosRequestConfig,
  ): Promise<T> {
    const response = await http.post<T>(url, payload, config);
    return response.data;
  },

  async put<T, TPayload = unknown>(
    url: string,
    payload?: TPayload,
    config?: AxiosRequestConfig,
  ): Promise<T> {
    const response = await http.put<T>(url, payload, config);
    return response.data;
  },

  async patch<T, TPayload = unknown>(
    url: string,
    payload?: TPayload,
    config?: AxiosRequestConfig,
  ): Promise<T> {
    const response = await http.patch<T>(url, payload, config);
    return response.data;
  },

  async delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await http.delete<T>(url, config);
    return response.data;
  },
};
