import { authService } from "@/services/authService";
import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useAuth } from "./useAuth";

// Mock the auth service
vi.mock("@/services/authService", () => ({
  authService: {
    getCurrentUser: vi.fn(),
    isAuthenticated: vi.fn(),
    login: vi.fn(),
    register: vi.fn(),
    logout: vi.fn(),
    updateProfile: vi.fn(),
    changePassword: vi.fn(),
    refreshAccessToken: vi.fn(),
    isTokenExpiringSoon: vi.fn(),
  },
}));

const mockAuthService = authService as any;

describe("useAuth Hook", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("initializes with current user from auth service", () => {
    const mockUser = {
      id: "1",
      name: "John Doe",
      email: "john@example.com",
      role: "user" as const,
      createdAt: new Date(),
      updatedAt: new Date(),
      preferences: {
        theme: "light" as const,
        notifications: true,
        language: "en",
        timezone: "UTC",
      },
    };

    mockAuthService.getCurrentUser.mockReturnValue(mockUser);
    mockAuthService.isAuthenticated.mockReturnValue(true);

    const { result } = renderHook(() => useAuth());

    expect(result.current.user).toEqual(mockUser);
    expect(result.current.isAuthenticated).toBe(true);
    expect(result.current.isLoading).toBe(false);
    expect(result.current.error).toBeNull();
  });

  it("handles login successfully", async () => {
    const mockUser = {
      id: "1",
      name: "John Doe",
      email: "john@example.com",
      role: "user" as const,
      createdAt: new Date(),
      updatedAt: new Date(),
      preferences: {
        theme: "light" as const,
        notifications: true,
        language: "en",
        timezone: "UTC",
      },
    };

    const credentials = {
      email: "john@example.com",
      password: "password123",
      rememberMe: false,
    };

    mockAuthService.login.mockResolvedValue(mockUser);
    mockAuthService.getCurrentUser.mockReturnValue(null);
    mockAuthService.isAuthenticated.mockReturnValue(false);

    const { result } = renderHook(() => useAuth());

    await act(async () => {
      await result.current.login(credentials);
    });

    expect(mockAuthService.login).toHaveBeenCalledWith(credentials);
    expect(result.current.user).toEqual(mockUser);
    expect(result.current.error).toBeNull();
  });

  it("handles login error", async () => {
    const credentials = {
      email: "john@example.com",
      password: "wrongpassword",
      rememberMe: false,
    };

    const errorMessage = "Invalid credentials";
    mockAuthService.login.mockRejectedValue(new Error(errorMessage));
    mockAuthService.getCurrentUser.mockReturnValue(null);
    mockAuthService.isAuthenticated.mockReturnValue(false);

    const { result } = renderHook(() => useAuth());

    await act(async () => {
      try {
        await result.current.login(credentials);
      } catch (error) {
        // Expected to throw
      }
    });

    expect(result.current.error).toBe(errorMessage);
    expect(result.current.user).toBeNull();
  });

  it("handles register successfully", async () => {
    const mockUser = {
      id: "1",
      name: "Jane Doe",
      email: "jane@example.com",
      role: "user" as const,
      createdAt: new Date(),
      updatedAt: new Date(),
      preferences: {
        theme: "light" as const,
        notifications: true,
        language: "en",
        timezone: "UTC",
      },
    };

    const userData = {
      name: "Jane Doe",
      email: "jane@example.com",
      password: "password123",
      confirmPassword: "password123",
      acceptTerms: true,
    };

    mockAuthService.register.mockResolvedValue(mockUser);
    mockAuthService.getCurrentUser.mockReturnValue(null);
    mockAuthService.isAuthenticated.mockReturnValue(false);

    const { result } = renderHook(() => useAuth());

    await act(async () => {
      await result.current.register(userData);
    });

    expect(mockAuthService.register).toHaveBeenCalledWith(userData);
    expect(result.current.user).toEqual(mockUser);
    expect(result.current.error).toBeNull();
  });

  it("handles logout successfully", async () => {
    const mockUser = {
      id: "1",
      name: "John Doe",
      email: "john@example.com",
      role: "user" as const,
      createdAt: new Date(),
      updatedAt: new Date(),
      preferences: {
        theme: "light" as const,
        notifications: true,
        language: "en",
        timezone: "UTC",
      },
    };

    mockAuthService.getCurrentUser.mockReturnValue(mockUser);
    mockAuthService.isAuthenticated.mockReturnValue(true);
    mockAuthService.logout.mockResolvedValue(undefined);

    const { result } = renderHook(() => useAuth());

    await act(async () => {
      await result.current.logout();
    });

    expect(mockAuthService.logout).toHaveBeenCalled();
    expect(result.current.user).toBeNull();
  });

  it("handles profile update successfully", async () => {
    const originalUser = {
      id: "1",
      name: "John Doe",
      email: "john@example.com",
      role: "user" as const,
      createdAt: new Date(),
      updatedAt: new Date(),
      preferences: {
        theme: "light" as const,
        notifications: true,
        language: "en",
        timezone: "UTC",
      },
    };

    const updatedUser = {
      ...originalUser,
      name: "John Smith",
    };

    const updateData = { name: "John Smith" };

    mockAuthService.getCurrentUser.mockReturnValue(originalUser);
    mockAuthService.isAuthenticated.mockReturnValue(true);
    mockAuthService.updateProfile.mockResolvedValue(updatedUser);

    const { result } = renderHook(() => useAuth());

    await act(async () => {
      await result.current.updateProfile(updateData);
    });

    expect(mockAuthService.updateProfile).toHaveBeenCalledWith(updateData);
    expect(result.current.user).toEqual(updatedUser);
  });

  it("handles password change successfully", async () => {
    const mockUser = {
      id: "1",
      name: "John Doe",
      email: "john@example.com",
      role: "user" as const,
      createdAt: new Date(),
      updatedAt: new Date(),
      preferences: {
        theme: "light" as const,
        notifications: true,
        language: "en",
        timezone: "UTC",
      },
    };

    mockAuthService.getCurrentUser.mockReturnValue(mockUser);
    mockAuthService.isAuthenticated.mockReturnValue(true);
    mockAuthService.changePassword.mockResolvedValue(undefined);

    const { result } = renderHook(() => useAuth());

    await act(async () => {
      await result.current.changePassword("oldPassword", "newPassword");
    });

    expect(mockAuthService.changePassword).toHaveBeenCalledWith("oldPassword", "newPassword");
    expect(result.current.error).toBeNull();
  });

  it("clears error when clearError is called", async () => {
    mockAuthService.getCurrentUser.mockReturnValue(null);
    mockAuthService.isAuthenticated.mockReturnValue(false);
    mockAuthService.login.mockRejectedValue(new Error("Test error"));

    const { result } = renderHook(() => useAuth());

    // Create an error first by attempting a failed login
    await act(async () => {
      try {
        await result.current.login({
          email: "test@example.com",
          password: "wrong",
          rememberMe: false,
        });
      } catch (error) {
        // Expected to throw
      }
    });

    expect(result.current.error).toBe("Test error");

    // Clear the error
    act(() => {
      result.current.clearError();
    });

    expect(result.current.error).toBeNull();
  });

  it("handles token refresh in useEffect", async () => {
    mockAuthService.getCurrentUser.mockReturnValue(null);
    mockAuthService.isAuthenticated.mockReturnValue(false);
    mockAuthService.isTokenExpiringSoon.mockReturnValue(true);
    mockAuthService.refreshAccessToken.mockResolvedValue("new-token");

    renderHook(() => useAuth());

    // Wait for useEffect to run
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });

    expect(mockAuthService.refreshAccessToken).toHaveBeenCalled();
  });

  it("handles token refresh failure", async () => {
    mockAuthService.getCurrentUser.mockReturnValue({
      id: "1",
      name: "John Doe",
      email: "john@example.com",
      role: "user" as const,
      createdAt: new Date(),
      updatedAt: new Date(),
      preferences: {
        theme: "light" as const,
        notifications: true,
        language: "en",
        timezone: "UTC",
      },
    });
    mockAuthService.isAuthenticated.mockReturnValue(true);
    mockAuthService.isTokenExpiringSoon.mockReturnValue(true);
    mockAuthService.refreshAccessToken.mockRejectedValue(new Error("Refresh failed"));

    const { result } = renderHook(() => useAuth());

    // Wait for useEffect to run
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });

    expect(result.current.user).toBeNull();
  });
});
