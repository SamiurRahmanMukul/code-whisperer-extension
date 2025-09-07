import { ApiError, ApiResponse } from "@/types";
import { API_BASE_URL, API_TIMEOUT, ERROR_MESSAGES, HTTP_STATUS } from "@/utils/constants";
import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from "axios";

/**
 * API Client class for handling HTTP requests
 */
class ApiClient {
  private instance: AxiosInstance;
  private baseURL: string;

  constructor(baseURL: string = API_BASE_URL) {
    this.baseURL = baseURL;
    this.instance = axios.create({
      baseURL,
      timeout: API_TIMEOUT,
      headers: {
        "Content-Type": "application/json",
      },
    });

    this.setupInterceptors();
  }

  /**
   * Setup request and response interceptors
   */
  private setupInterceptors(): void {
    // Request interceptor
    this.instance.interceptors.request.use(
      (config) => {
        // Add auth token if available
        const token = this.getAuthToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }

        // Add request timestamp
        config.metadata = { startTime: new Date() };

        console.log(`🚀 API Request: ${config.method?.toUpperCase()} ${config.url}`);
        return config;
      },
      (error) => {
        console.error("❌ Request Error:", error);
        return Promise.reject(error);
      }
    );

    // Response interceptor
    this.instance.interceptors.response.use(
      (response: AxiosResponse) => {
        const duration = new Date().getTime() - response.config.metadata?.startTime?.getTime();
        console.log(`✅ API Response: ${response.status} ${response.config.url} (${duration}ms)`);
        return response;
      },
      (error) => {
        const duration = error.config?.metadata?.startTime ? new Date().getTime() - error.config.metadata.startTime.getTime() : 0;

        console.error(`❌ API Error: ${error.response?.status || "Network"} ${error.config?.url} (${duration}ms)`);

        return Promise.reject(this.handleError(error));
      }
    );
  }

  /**
   * Get authentication token from storage
   */
  private getAuthToken(): string | null {
    return localStorage.getItem("auth_token");
  }

  /**
   * Handle API errors
   */
  private handleError(error: any): ApiError {
    if (error.response) {
      // Server responded with error status
      const { status, data } = error.response;

      switch (status) {
        case HTTP_STATUS.BAD_REQUEST:
          return {
            message: data?.message || ERROR_MESSAGES.VALIDATION_ERROR,
            code: "BAD_REQUEST",
            details: data?.details,
          };
        case HTTP_STATUS.UNAUTHORIZED:
          this.handleUnauthorized();
          return {
            message: ERROR_MESSAGES.UNAUTHORIZED,
            code: "UNAUTHORIZED",
          };
        case HTTP_STATUS.FORBIDDEN:
          return {
            message: ERROR_MESSAGES.FORBIDDEN,
            code: "FORBIDDEN",
          };
        case HTTP_STATUS.NOT_FOUND:
          return {
            message: ERROR_MESSAGES.NOT_FOUND,
            code: "NOT_FOUND",
          };
        case HTTP_STATUS.UNPROCESSABLE_ENTITY:
          return {
            message: data?.message || ERROR_MESSAGES.VALIDATION_ERROR,
            code: "VALIDATION_ERROR",
            details: data?.details,
          };
        case HTTP_STATUS.INTERNAL_SERVER_ERROR:
        case HTTP_STATUS.BAD_GATEWAY:
        case HTTP_STATUS.SERVICE_UNAVAILABLE:
          return {
            message: ERROR_MESSAGES.SERVER_ERROR,
            code: "SERVER_ERROR",
          };
        default:
          return {
            message: data?.message || ERROR_MESSAGES.UNKNOWN_ERROR,
            code: "UNKNOWN_ERROR",
          };
      }
    } else if (error.request) {
      // Network error
      return {
        message: ERROR_MESSAGES.NETWORK_ERROR,
        code: "NETWORK_ERROR",
      };
    } else {
      // Other error
      return {
        message: error.message || ERROR_MESSAGES.UNKNOWN_ERROR,
        code: "UNKNOWN_ERROR",
      };
    }
  }

  /**
   * Handle unauthorized access
   */
  private handleUnauthorized(): void {
    // Clear auth data
    localStorage.removeItem("auth_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("user_data");

    // Redirect to login (in a real app, you'd use your router)
    window.location.href = "/login";
  }

  /**
   * Generic GET request
   */
  async get<T>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response = await this.instance.get<ApiResponse<T>>(url, config);
    return response.data;
  }

  /**
   * Generic POST request
   */
  async post<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response = await this.instance.post<ApiResponse<T>>(url, data, config);
    return response.data;
  }

  /**
   * Generic PUT request
   */
  async put<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response = await this.instance.put<ApiResponse<T>>(url, data, config);
    return response.data;
  }

  /**
   * Generic PATCH request
   */
  async patch<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response = await this.instance.patch<ApiResponse<T>>(url, data, config);
    return response.data;
  }

  /**
   * Generic DELETE request
   */
  async delete<T>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response = await this.instance.delete<ApiResponse<T>>(url, config);
    return response.data;
  }

  /**
   * Upload file
   */
  async upload<T>(url: string, file: File, onProgress?: (progress: number) => void): Promise<ApiResponse<T>> {
    const formData = new FormData();
    formData.append("file", file);

    const config: AxiosRequestConfig = {
      headers: {
        "Content-Type": "multipart/form-data",
      },
      onUploadProgress: (progressEvent) => {
        if (onProgress && progressEvent.total) {
          const progress = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          onProgress(progress);
        }
      },
    };

    const response = await this.instance.post<ApiResponse<T>>(url, formData, config);
    return response.data;
  }

  /**
   * Download file
   */
  async download(url: string, filename?: string): Promise<void> {
    const response = await this.instance.get(url, {
      responseType: "blob",
    });

    const blob = new Blob([response.data]);
    const downloadUrl = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = downloadUrl;
    link.download = filename || "download";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(downloadUrl);
  }

  /**
   * Set auth token
   */
  setAuthToken(token: string): void {
    localStorage.setItem("auth_token", token);
  }

  /**
   * Clear auth token
   */
  clearAuthToken(): void {
    localStorage.removeItem("auth_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("user_data");
  }

  /**
   * Update base URL
   */
  setBaseURL(baseURL: string): void {
    this.baseURL = baseURL;
    this.instance.defaults.baseURL = baseURL;
  }

  /**
   * Get current base URL
   */
  getBaseURL(): string {
    return this.baseURL;
  }
}

// Create and export default instance
export const apiClient = new ApiClient();

// Export the class for creating custom instances
export { ApiClient };

// Export common HTTP methods for convenience
export const api = {
  get: <T>(url: string, config?: AxiosRequestConfig) => apiClient.get<T>(url, config),
  post: <T>(url: string, data?: any, config?: AxiosRequestConfig) => apiClient.post<T>(url, data, config),
  put: <T>(url: string, data?: any, config?: AxiosRequestConfig) => apiClient.put<T>(url, data, config),
  patch: <T>(url: string, data?: any, config?: AxiosRequestConfig) => apiClient.patch<T>(url, data, config),
  delete: <T>(url: string, config?: AxiosRequestConfig) => apiClient.delete<T>(url, config),
  upload: <T>(url: string, file: File, onProgress?: (progress: number) => void) => apiClient.upload<T>(url, file, onProgress),
  download: (url: string, filename?: string) => apiClient.download(url, filename),
};
