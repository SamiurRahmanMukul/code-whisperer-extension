import { VALIDATION_RULES } from "./constants";

/**
 * Validation result interface
 */
export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

/**
 * Validation rule interface
 */
export interface ValidationRule {
  test: (value: any) => boolean;
  message: string;
}

/**
 * Create a validation rule
 */
export function createRule(test: (value: any) => boolean, message: string): ValidationRule {
  return { test, message };
}

/**
 * Validate a value against multiple rules
 */
export function validate(value: any, rules: ValidationRule[]): ValidationResult {
  const errors: string[] = [];

  for (const rule of rules) {
    if (!rule.test(value)) {
      errors.push(rule.message);
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Common validation rules
 */
export const validationRules = {
  required: (message: string = "This field is required") =>
    createRule((value) => {
      if (typeof value === "string") {
        return value.trim().length > 0;
      }
      if (Array.isArray(value)) {
        return value.length > 0;
      }
      return value !== null && value !== undefined;
    }, message),

  email: (message: string = "Please enter a valid email address") =>
    createRule((value) => {
      if (!value) {
        return true;
      } // Allow empty for optional fields
      return VALIDATION_RULES.EMAIL_REGEX.test(value);
    }, message),

  minLength: (min: number, message?: string) =>
    createRule((value) => {
      if (!value) {
        return true;
      }
      return String(value).length >= min;
    }, message || `Must be at least ${min} characters long`),

  maxLength: (max: number, message?: string) =>
    createRule((value) => {
      if (!value) {
        return true;
      }
      return String(value).length <= max;
    }, message || `Must be no more than ${max} characters long`),

  min: (min: number, message?: string) =>
    createRule((value) => {
      if (!value) {
        return true;
      }
      return Number(value) >= min;
    }, message || `Must be at least ${min}`),

  max: (max: number, message?: string) =>
    createRule((value) => {
      if (!value) {
        return true;
      }
      return Number(value) <= max;
    }, message || `Must be no more than ${max}`),

  pattern: (regex: RegExp, message: string) =>
    createRule((value) => {
      if (!value) {
        return true;
      }
      return regex.test(value);
    }, message),

  url: (message: string = "Please enter a valid URL") =>
    createRule((value) => {
      if (!value) {
        return true;
      }
      return VALIDATION_RULES.URL_REGEX.test(value);
    }, message),

  phone: (message: string = "Please enter a valid phone number") =>
    createRule((value) => {
      if (!value) {
        return true;
      }
      return VALIDATION_RULES.PHONE_REGEX.test(value);
    }, message),

  numeric: (message: string = "Please enter a valid number") =>
    createRule((value) => {
      if (!value) {
        return true;
      }
      return !isNaN(Number(value));
    }, message),

  integer: (message: string = "Please enter a valid integer") =>
    createRule((value) => {
      if (!value) {
        return true;
      }
      return Number.isInteger(Number(value));
    }, message),

  positive: (message: string = "Must be a positive number") =>
    createRule((value) => {
      if (!value) {
        return true;
      }
      return Number(value) > 0;
    }, message),

  nonNegative: (message: string = "Must be a non-negative number") =>
    createRule((value) => {
      if (!value) {
        return true;
      }
      return Number(value) >= 0;
    }, message),

  oneOf: (options: any[], message?: string) =>
    createRule((value) => {
      if (!value) {
        return true;
      }
      return options.includes(value);
    }, message || `Must be one of: ${options.join(", ")}`),

  notOneOf: (options: any[], message?: string) =>
    createRule((value) => {
      if (!value) {
        return true;
      }
      return !options.includes(value);
    }, message || `Must not be one of: ${options.join(", ")}`),

  matches: (field: string, message?: string) =>
    createRule((value, context) => {
      if (!value) {
        return true;
      }
      return value === context?.[field];
    }, message || `Must match ${field}`),

  custom: (validator: (value: any, context?: any) => boolean, message: string) => createRule(validator, message),
};

/**
 * Validate email format
 */
export function isValidEmail(email: string): boolean {
  return VALIDATION_RULES.EMAIL_REGEX.test(email);
}

/**
 * Validate password strength
 */
export function validatePassword(password: string): ValidationResult {
  const errors: string[] = [];

  if (password.length < VALIDATION_RULES.PASSWORD_MIN_LENGTH) {
    errors.push(`Password must be at least ${VALIDATION_RULES.PASSWORD_MIN_LENGTH} characters long`);
  }

  if (password.length > VALIDATION_RULES.PASSWORD_MAX_LENGTH) {
    errors.push(`Password must be no more than ${VALIDATION_RULES.PASSWORD_MAX_LENGTH} characters long`);
  }

  if (!/[a-z]/.test(password)) {
    errors.push("Password must contain at least one lowercase letter");
  }

  if (!/[A-Z]/.test(password)) {
    errors.push("Password must contain at least one uppercase letter");
  }

  if (!/\d/.test(password)) {
    errors.push("Password must contain at least one number");
  }

  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    errors.push("Password must contain at least one special character");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Get password strength score (0-4)
 */
export function getPasswordStrength(password: string): number {
  let score = 0;

  if (password.length >= 8) {
    score++;
  }
  if (/[a-z]/.test(password)) {
    score++;
  }
  if (/[A-Z]/.test(password)) {
    score++;
  }
  if (/\d/.test(password)) {
    score++;
  }
  if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    score++;
  }

  return Math.min(score, 4);
}

/**
 * Get password strength label
 */
export function getPasswordStrengthLabel(score: number): string {
  const labels = ["Very Weak", "Weak", "Fair", "Good", "Strong"];
  return labels[score] || "Very Weak";
}

/**
 * Validate username
 */
export function validateUsername(username: string): ValidationResult {
  const errors: string[] = [];

  if (!username || username.trim().length === 0) {
    errors.push("Username is required");
  } else {
    if (username.length < VALIDATION_RULES.USERNAME_MIN_LENGTH) {
      errors.push(`Username must be at least ${VALIDATION_RULES.USERNAME_MIN_LENGTH} characters long`);
    }

    if (username.length > VALIDATION_RULES.USERNAME_MAX_LENGTH) {
      errors.push(`Username must be no more than ${VALIDATION_RULES.USERNAME_MAX_LENGTH} characters long`);
    }

    if (!/^[a-zA-Z0-9_-]+$/.test(username)) {
      errors.push("Username can only contain letters, numbers, underscores, and hyphens");
    }

    if (/^[_-]/.test(username) || /[_-]$/.test(username)) {
      errors.push("Username cannot start or end with underscore or hyphen");
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Validate phone number
 */
export function isValidPhoneNumber(phone: string): boolean {
  return VALIDATION_RULES.PHONE_REGEX.test(phone);
}

/**
 * Validate URL
 */
export function isValidUrl(url: string): boolean {
  return VALIDATION_RULES.URL_REGEX.test(url);
}

/**
 * Validate credit card number using Luhn algorithm
 */
export function isValidCreditCard(cardNumber: string): boolean {
  const num = cardNumber.replace(/\D/g, "");

  if (num.length < 13 || num.length > 19) {
    return false;
  }

  let sum = 0;
  let isEven = false;

  for (let i = num.length - 1; i >= 0; i--) {
    let digit = parseInt(num.charAt(i), 10);

    if (isEven) {
      digit *= 2;
      if (digit > 9) {
        digit -= 9;
      }
    }

    sum += digit;
    isEven = !isEven;
  }

  return sum % 10 === 0;
}

/**
 * Validate date range
 */
export function isValidDateRange(startDate: Date, endDate: Date): boolean {
  return startDate <= endDate;
}

/**
 * Validate file type
 */
export function isValidFileType(file: File, allowedTypes: string[]): boolean {
  return allowedTypes.includes(file.type);
}

/**
 * Validate file size
 */
export function isValidFileSize(file: File, maxSize: number): boolean {
  return file.size <= maxSize;
}

/**
 * Sanitize string input
 */
export function sanitizeString(input: string): string {
  return input
    .trim()
    .replace(/[<>]/g, "") // Remove potential HTML tags
    .replace(/javascript:/gi, "") // Remove javascript: protocol
    .replace(/on\w+=/gi, ""); // Remove event handlers
}

/**
 * Validate and sanitize HTML
 */
export function sanitizeHtml(html: string): string {
  // This is a basic sanitizer - in production, use a library like DOMPurify
  return html
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, "")
    .replace(/javascript:/gi, "")
    .replace(/on\w+\s*=/gi, "");
}

/**
 * Validate JSON string
 */
export function isValidJson(jsonString: string): boolean {
  try {
    JSON.parse(jsonString);
    return true;
  } catch {
    return false;
  }
}

/**
 * Validate hex color
 */
export function isValidHexColor(color: string): boolean {
  return /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(color);
}

/**
 * Validate RGB color
 */
export function isValidRgbColor(color: string): boolean {
  return /^rgb\(\s*([01]?[0-9]?[0-9]|2[0-4][0-9]|25[0-5])\s*,\s*([01]?[0-9]?[0-9]|2[0-4][0-9]|25[0-5])\s*,\s*([01]?[0-9]?[0-9]|2[0-4][0-9]|25[0-5])\s*\)$/.test(color);
}

/**
 * Validate IP address
 */
export function isValidIpAddress(ip: string): boolean {
  const ipv4Regex = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
  const ipv6Regex = /^(?:[0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}$/;

  return ipv4Regex.test(ip) || ipv6Regex.test(ip);
}
