import { ApiResponse, LoginForm, RegisterForm, User } from "@/types";
import { AUTH_TOKEN_KEY, REFRESH_TOKEN_KEY, USER_DATA_KEY } from "@/utils/constants";
import { api } from "./api";

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface LoginResponse {
  user: User;
  tokens: AuthTokens;
}

export interface RefreshTokenResponse {
  accessToken: string;
  expiresIn: number;
}

/**
 * Authentication Service
 * Handles user authentication, token management, and user session
 */
class AuthService {
  private user: User | null = null;
  private accessToken: string | null = null;
  private refreshToken: string | null = null;
  private tokenExpiryTime: number | null = null;

  constructor() {
    this.loadFromStorage();
  }

  /**
   * Load authentication data from localStorage
   */
  private loadFromStorage(): void {
    try {
      const token = localStorage.getItem(AUTH_TOKEN_KEY);
      const refreshToken = localStorage.getItem(REFRESH_TOKEN_KEY);
      const userData = localStorage.getItem(USER_DATA_KEY);

      if (token && refreshToken && userData) {
        this.accessToken = token;
        this.refreshToken = refreshToken;
        this.user = JSON.parse(userData);

        // Check if token is expired
        const tokenData = this.parseJWT(token);
        if (tokenData && tokenData.exp) {
          this.tokenExpiryTime = tokenData.exp * 1000;

          if (Date.now() >= this.tokenExpiryTime) {
            this.refreshAccessToken();
          }
        }
      }
    } catch (error) {
      console.error("Error loading auth data from storage:", error);
      this.clearAuthData();
    }
  }

  /**
   * Save authentication data to localStorage
   */
  private saveToStorage(user: User, tokens: AuthTokens): void {
    localStorage.setItem(AUTH_TOKEN_KEY, tokens.accessToken);
    localStorage.setItem(REFRESH_TOKEN_KEY, tokens.refreshToken);
    localStorage.setItem(USER_DATA_KEY, JSON.stringify(user));

    this.user = user;
    this.accessToken = tokens.accessToken;
    this.refreshToken = tokens.refreshToken;
    this.tokenExpiryTime = Date.now() + tokens.expiresIn * 1000;
  }

  /**
   * Clear authentication data
   */
  private clearAuthData(): void {
    localStorage.removeItem(AUTH_TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
    localStorage.removeItem(USER_DATA_KEY);

    this.user = null;
    this.accessToken = null;
    this.refreshToken = null;
    this.tokenExpiryTime = null;
  }

  /**
   * Parse JWT token to extract payload
   */
  private parseJWT(token: string): any {
    try {
      const base64Url = token.split(".")[1];
      const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split("")
          .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
          .join("")
      );
      return JSON.parse(jsonPayload);
    } catch (error) {
      console.error("Error parsing JWT:", error);
      return null;
    }
  }

  /**
   * Login user with email and password
   */
  async login(credentials: LoginForm): Promise<User> {
    try {
      const response: ApiResponse<LoginResponse> = await api.post("/auth/login", credentials);

      if (response.success && response.data) {
        this.saveToStorage(response.data.user, response.data.tokens);
        return response.data.user;
      } else {
        throw new Error(response.message || "Login failed");
      }
    } catch (error) {
      console.error("Login error:", error);
      throw error;
    }
  }

  /**
   * Register new user
   */
  async register(userData: RegisterForm): Promise<User> {
    try {
      const response: ApiResponse<LoginResponse> = await api.post("/auth/register", userData);

      if (response.success && response.data) {
        this.saveToStorage(response.data.user, response.data.tokens);
        return response.data.user;
      } else {
        throw new Error(response.message || "Registration failed");
      }
    } catch (error) {
      console.error("Registration error:", error);
      throw error;
    }
  }

  /**
   * Logout user
   */
  async logout(): Promise<void> {
    try {
      if (this.refreshToken) {
        await api.post("/auth/logout", { refreshToken: this.refreshToken });
      }
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      this.clearAuthData();
    }
  }

  /**
   * Refresh access token
   */
  async refreshAccessToken(): Promise<string | null> {
    if (!this.refreshToken) {
      this.clearAuthData();
      return null;
    }

    try {
      const response: ApiResponse<RefreshTokenResponse> = await api.post("/auth/refresh", {
        refreshToken: this.refreshToken,
      });

      if (response.success && response.data) {
        this.accessToken = response.data.accessToken;
        this.tokenExpiryTime = Date.now() + response.data.expiresIn * 1000;

        localStorage.setItem(AUTH_TOKEN_KEY, response.data.accessToken);

        return response.data.accessToken;
      } else {
        throw new Error("Token refresh failed");
      }
    } catch (error) {
      console.error("Token refresh error:", error);
      this.clearAuthData();
      return null;
    }
  }

  /**
   * Get current user
   */
  getCurrentUser(): User | null {
    return this.user;
  }

  /**
   * Get access token
   */
  getAccessToken(): string | null {
    return this.accessToken;
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    return !!this.user && !!this.accessToken && this.isTokenValid();
  }

  /**
   * Check if token is valid (not expired)
   */
  private isTokenValid(): boolean {
    if (!this.tokenExpiryTime) {
      return false;
    }
    return Date.now() < this.tokenExpiryTime;
  }

  /**
   * Get user profile
   */
  async getProfile(): Promise<User> {
    try {
      const response: ApiResponse<User> = await api.get("/auth/profile");

      if (response.success && response.data) {
        this.user = response.data;
        localStorage.setItem(USER_DATA_KEY, JSON.stringify(response.data));
        return response.data;
      } else {
        throw new Error(response.message || "Failed to get profile");
      }
    } catch (error) {
      console.error("Get profile error:", error);
      throw error;
    }
  }

  /**
   * Update user profile
   */
  async updateProfile(userData: Partial<User>): Promise<User> {
    try {
      const response: ApiResponse<User> = await api.put("/auth/profile", userData);

      if (response.success && response.data) {
        this.user = response.data;
        localStorage.setItem(USER_DATA_KEY, JSON.stringify(response.data));
        return response.data;
      } else {
        throw new Error(response.message || "Failed to update profile");
      }
    } catch (error) {
      console.error("Update profile error:", error);
      throw error;
    }
  }

  /**
   * Change password
   */
  async changePassword(currentPassword: string, newPassword: string): Promise<void> {
    try {
      const response: ApiResponse<void> = await api.post("/auth/change-password", {
        currentPassword,
        newPassword,
      });

      if (!response.success) {
        throw new Error(response.message || "Failed to change password");
      }
    } catch (error) {
      console.error("Change password error:", error);
      throw error;
    }
  }

  /**
   * Request password reset
   */
  async requestPasswordReset(email: string): Promise<void> {
    try {
      const response: ApiResponse<void> = await api.post("/auth/forgot-password", { email });

      if (!response.success) {
        throw new Error(response.message || "Failed to request password reset");
      }
    } catch (error) {
      console.error("Password reset request error:", error);
      throw error;
    }
  }

  /**
   * Reset password with token
   */
  async resetPassword(token: string, newPassword: string): Promise<void> {
    try {
      const response: ApiResponse<void> = await api.post("/auth/reset-password", {
        token,
        newPassword,
      });

      if (!response.success) {
        throw new Error(response.message || "Failed to reset password");
      }
    } catch (error) {
      console.error("Password reset error:", error);
      throw error;
    }
  }

  /**
   * Verify email address
   */
  async verifyEmail(token: string): Promise<void> {
    try {
      const response: ApiResponse<void> = await api.post("/auth/verify-email", { token });

      if (!response.success) {
        throw new Error(response.message || "Failed to verify email");
      }
    } catch (error) {
      console.error("Email verification error:", error);
      throw error;
    }
  }

  /**
   * Resend email verification
   */
  async resendEmailVerification(): Promise<void> {
    try {
      const response: ApiResponse<void> = await api.post("/auth/resend-verification");

      if (!response.success) {
        throw new Error(response.message || "Failed to resend verification email");
      }
    } catch (error) {
      console.error("Resend verification error:", error);
      throw error;
    }
  }

  /**
   * Check if user has specific role
   */
  hasRole(role: string): boolean {
    return this.user?.role === role;
  }

  /**
   * Check if user has any of the specified roles
   */
  hasAnyRole(roles: string[]): boolean {
    return !!this.user?.role && roles.includes(this.user.role);
  }

  /**
   * Get time until token expires (in milliseconds)
   */
  getTokenTimeToExpiry(): number {
    if (!this.tokenExpiryTime) {
      return 0;
    }
    return Math.max(0, this.tokenExpiryTime - Date.now());
  }

  /**
   * Check if token will expire soon (within 5 minutes)
   */
  isTokenExpiringSoon(): boolean {
    const timeToExpiry = this.getTokenTimeToExpiry();
    return timeToExpiry > 0 && timeToExpiry < 5 * 60 * 1000; // 5 minutes
  }
}

// Create and export singleton instance
export const authService = new AuthService();

// Export the class for testing or custom instances
export { AuthService };
