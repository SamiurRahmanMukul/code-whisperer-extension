// Example file to demonstrate Code Whisperer functionality
import { apiClient } from "./apiClient";

// This will be detected as a common pattern
export const fetchUsers = async () => {
  return apiClient.get("/users");
};

export const fetchUserById = async (id: string) => {
  return apiClient.get(`/users/${id}`);
};

// This will be detected as a less common pattern
export const fetchPosts = async () => {
  return fetch("/api/posts").then((res) => res.json());
};

// Common error handling pattern
export const safeApiCall = async (fn: () => Promise<any>) => {
  try {
    return await fn();
  } catch (error) {
    console.error("API call failed:", error);
    throw error;
  }
};

// Less common error handling
export const unsafeApiCall = async (fn: () => Promise<any>) => {
  return fn().catch((error) => {
    console.error("Error:", error);
    throw error;
  });
};
