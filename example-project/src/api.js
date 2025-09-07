"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.unsafeApiCall = exports.safeApiCall = exports.fetchPosts = exports.fetchUserById = exports.fetchUsers = void 0;
// Example file to demonstrate Code Whisperer functionality
const apiClient_1 = require("./apiClient");
// This will be detected as a common pattern
const fetchUsers = async () => {
  return apiClient_1.apiClient.get("/users");
};
exports.fetchUsers = fetchUsers;
const fetchUserById = async (id) => {
  return apiClient_1.apiClient.get(`/users/${id}`);
};
exports.fetchUserById = fetchUserById;
// This will be detected as a less common pattern
const fetchPosts = async () => {
  return fetch("/api/posts").then((res) => res.json());
};
exports.fetchPosts = fetchPosts;
// Common error handling pattern
const safeApiCall = async (fn) => {
  try {
    return await fn();
  } catch (error) {
    console.error("API call failed:", error);
    throw error;
  }
};
exports.safeApiCall = safeApiCall;
// Less common error handling
const unsafeApiCall = async (fn) => {
  return fn().catch((error) => {
    console.error("Error:", error);
    throw error;
  });
};
exports.unsafeApiCall = unsafeApiCall;
//# sourceMappingURL=api.js.map
