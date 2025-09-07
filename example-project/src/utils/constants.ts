// API Configuration
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3001/api";
export const API_TIMEOUT = 10000;
export const API_RETRY_ATTEMPTS = 3;

// Authentication
export const AUTH_TOKEN_KEY = "auth_token";
export const REFRESH_TOKEN_KEY = "refresh_token";
export const USER_DATA_KEY = "user_data";
export const TOKEN_EXPIRY_BUFFER = 5 * 60 * 1000; // 5 minutes

// Local Storage Keys
export const STORAGE_KEYS = {
  THEME: "app_theme",
  LANGUAGE: "app_language",
  USER_PREFERENCES: "user_preferences",
  CART_ITEMS: "cart_items",
  RECENT_SEARCHES: "recent_searches",
  FAVORITES: "user_favorites",
} as const;

// Application Constants
export const APP_NAME = "Code Whisperer Example";
export const APP_VERSION = "1.0.0";
export const APP_DESCRIPTION = "A comprehensive example app for testing Code Whisperer extension";

// Pagination
export const DEFAULT_PAGE_SIZE = 20;
export const MAX_PAGE_SIZE = 100;
export const MIN_PAGE_SIZE = 5;

// Validation Rules
export const VALIDATION_RULES = {
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PASSWORD_MIN_LENGTH: 8,
  PASSWORD_MAX_LENGTH: 128,
  USERNAME_MIN_LENGTH: 3,
  USERNAME_MAX_LENGTH: 30,
  PHONE_REGEX: /^\+?[\d\s\-\(\)]+$/,
  URL_REGEX: /^https?:\/\/.+/,
} as const;

// HTTP Status Codes
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  INTERNAL_SERVER_ERROR: 500,
  BAD_GATEWAY: 502,
  SERVICE_UNAVAILABLE: 503,
} as const;

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: "Network error. Please check your connection.",
  UNAUTHORIZED: "You are not authorized to perform this action.",
  FORBIDDEN: "Access denied.",
  NOT_FOUND: "The requested resource was not found.",
  VALIDATION_ERROR: "Please check your input and try again.",
  SERVER_ERROR: "Something went wrong on our end. Please try again later.",
  TIMEOUT_ERROR: "Request timed out. Please try again.",
  UNKNOWN_ERROR: "An unexpected error occurred.",
} as const;

// Success Messages
export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: "Successfully logged in!",
  LOGOUT_SUCCESS: "Successfully logged out!",
  REGISTER_SUCCESS: "Account created successfully!",
  PROFILE_UPDATED: "Profile updated successfully!",
  PASSWORD_CHANGED: "Password changed successfully!",
  EMAIL_VERIFIED: "Email verified successfully!",
  DATA_SAVED: "Data saved successfully!",
  DATA_DELETED: "Data deleted successfully!",
} as const;

// Theme Configuration
export const THEME_OPTIONS = ["light", "dark", "auto"] as const;
export const DEFAULT_THEME = "light";

// Language Configuration
export const SUPPORTED_LANGUAGES = [
  { code: "en", name: "English", flag: "🇺🇸" },
  { code: "es", name: "Español", flag: "🇪🇸" },
  { code: "fr", name: "Français", flag: "🇫🇷" },
  { code: "de", name: "Deutsch", flag: "🇩🇪" },
  { code: "it", name: "Italiano", flag: "🇮🇹" },
  { code: "pt", name: "Português", flag: "🇵🇹" },
  { code: "ru", name: "Русский", flag: "🇷🇺" },
  { code: "ja", name: "日本語", flag: "🇯🇵" },
  { code: "ko", name: "한국어", flag: "🇰🇷" },
  { code: "zh", name: "中文", flag: "🇨🇳" },
] as const;

export const DEFAULT_LANGUAGE = "en";

// File Upload Configuration
export const FILE_UPLOAD = {
  MAX_SIZE: 10 * 1024 * 1024, // 10MB
  ALLOWED_TYPES: ["image/jpeg", "image/png", "image/gif", "image/webp"],
  ALLOWED_EXTENSIONS: [".jpg", ".jpeg", ".png", ".gif", ".webp"],
} as const;

// Date and Time Formats
export const DATE_FORMATS = {
  SHORT: "MM/dd/yyyy",
  MEDIUM: "MMM dd, yyyy",
  LONG: "MMMM dd, yyyy",
  FULL: "EEEE, MMMM dd, yyyy",
  TIME: "HH:mm",
  TIME_WITH_SECONDS: "HH:mm:ss",
  DATETIME: "MM/dd/yyyy HH:mm",
  ISO: "yyyy-MM-dd'T'HH:mm:ss.SSSxxx",
} as const;

// Animation Durations (in milliseconds)
export const ANIMATION_DURATION = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500,
  EXTRA_SLOW: 1000,
} as const;

// Breakpoints (matching theme.ts)
export const BREAKPOINTS = {
  SM: 640,
  MD: 768,
  LG: 1024,
  XL: 1280,
  "2XL": 1536,
} as const;

// Z-Index Values (matching theme.ts)
export const Z_INDEX = {
  DROPDOWN: 1000,
  STICKY: 1020,
  FIXED: 1030,
  MODAL: 1040,
  POPOVER: 1050,
  TOOLTIP: 1060,
} as const;

// Product Categories
export const PRODUCT_CATEGORIES = [
  { id: "1", name: "Electronics", slug: "electronics" },
  { id: "2", name: "Clothing", slug: "clothing" },
  { id: "3", name: "Books", slug: "books" },
  { id: "4", name: "Home & Garden", slug: "home-garden" },
  { id: "5", name: "Sports & Outdoors", slug: "sports-outdoors" },
  { id: "6", name: "Health & Beauty", slug: "health-beauty" },
  { id: "7", name: "Toys & Games", slug: "toys-games" },
  { id: "8", name: "Automotive", slug: "automotive" },
] as const;

// User Roles
export const USER_ROLES = ["admin", "moderator", "user"] as const;
export const DEFAULT_USER_ROLE = "user";

// Notification Types
export const NOTIFICATION_TYPES = ["info", "success", "warning", "error"] as const;
export const DEFAULT_NOTIFICATION_DURATION = 5000; // 5 seconds
