import { cn } from "@/utils/helpers";
import React, { ButtonHTMLAttributes, forwardRef } from "react";
import styled, { css } from "styled-components";

// Styled components approach
const StyledButton = styled.button<{
  $variant: ButtonVariant;
  $size: ButtonSize;
  $fullWidth?: boolean;
  $loading?: boolean;
}>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${(props) => props.theme.spacing.sm};
  font-family: ${(props) => props.theme.typography.fontFamily.sans.join(", ")};
  font-weight: ${(props) => props.theme.typography.fontWeight.medium};
  border: none;
  border-radius: ${(props) => props.theme.borderRadius.md};
  cursor: pointer;
  transition: ${(props) => props.theme.transitions.default};
  text-decoration: none;
  white-space: nowrap;
  user-select: none;

  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }

  ${(props) =>
    props.$fullWidth &&
    css`
      width: 100%;
    `}

  ${(props) =>
    props.$loading &&
    css`
      cursor: wait;
    `}

  /* Variant styles */
  ${(props) => {
    switch (props.$variant) {
      case "primary":
        return css`
          background-color: ${props.theme.colors.primary};
          color: white;

          &:hover:not(:disabled) {
            background-color: ${props.theme.colors.primaryHover};
          }

          &:focus {
            outline: none;
            box-shadow: 0 0 0 3px ${props.theme.colors.primary}40;
          }
        `;
      case "secondary":
        return css`
          background-color: ${props.theme.colors.backgroundSecondary};
          color: ${props.theme.colors.text};
          border: 1px solid ${props.theme.colors.border};

          &:hover:not(:disabled) {
            background-color: ${props.theme.colors.border};
          }

          &:focus {
            outline: none;
            box-shadow: 0 0 0 3px ${props.theme.colors.border}40;
          }
        `;
      case "outline":
        return css`
          background-color: transparent;
          color: ${props.theme.colors.primary};
          border: 1px solid ${props.theme.colors.primary};

          &:hover:not(:disabled) {
            background-color: ${props.theme.colors.primary};
            color: white;
          }

          &:focus {
            outline: none;
            box-shadow: 0 0 0 3px ${props.theme.colors.primary}40;
          }
        `;
      case "ghost":
        return css`
          background-color: transparent;
          color: ${props.theme.colors.text};

          &:hover:not(:disabled) {
            background-color: ${props.theme.colors.backgroundSecondary};
          }

          &:focus {
            outline: none;
            box-shadow: 0 0 0 3px ${props.theme.colors.border}40;
          }
        `;
      case "danger":
        return css`
          background-color: ${props.theme.colors.error};
          color: white;

          &:hover:not(:disabled) {
            background-color: #dc2626;
          }

          &:focus {
            outline: none;
            box-shadow: 0 0 0 3px ${props.theme.colors.error}40;
          }
        `;
      default:
        return css`
          background-color: ${props.theme.colors.primary};
          color: white;
        `;
    }
  }}

  /* Size styles */
  ${(props) => {
    switch (props.$size) {
      case "sm":
        return css`
          padding: ${props.theme.spacing.xs} ${props.theme.spacing.sm};
          font-size: ${props.theme.typography.fontSize.sm};
          min-height: 32px;
        `;
      case "md":
        return css`
          padding: ${props.theme.spacing.sm} ${props.theme.spacing.md};
          font-size: ${props.theme.typography.fontSize.base};
          min-height: 40px;
        `;
      case "lg":
        return css`
          padding: ${props.theme.spacing.md} ${props.theme.spacing.lg};
          font-size: ${props.theme.typography.fontSize.lg};
          min-height: 48px;
        `;
      default:
        return css`
          padding: ${props.theme.spacing.sm} ${props.theme.spacing.md};
          font-size: ${props.theme.typography.fontSize.base};
          min-height: 40px;
        `;
    }
  }}
`;

const LoadingSpinner = styled.div`
  width: 16px;
  height: 16px;
  border: 2px solid transparent;
  border-top: 2px solid currentColor;
  border-radius: 50%;
  animation: spin 1s linear infinite;

  @keyframes spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }
`;

// Types
export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  children: React.ReactNode;
}

// Button component using forwardRef for ref forwarding
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(({ variant = "primary", size = "md", fullWidth = false, loading = false, leftIcon, rightIcon, children, disabled, className, ...props }, ref) => {
  const isDisabled = disabled || loading;

  return (
    <StyledButton ref={ref} $variant={variant} $size={size} $fullWidth={fullWidth} $loading={loading} disabled={isDisabled} className={cn("button", className)} {...props}>
      {loading && <LoadingSpinner />}
      {!loading && leftIcon && <span className="button-icon">{leftIcon}</span>}
      <span className="button-text">{children}</span>
      {!loading && rightIcon && <span className="button-icon">{rightIcon}</span>}
    </StyledButton>
  );
});

Button.displayName = "Button";

// Alternative CSS-in-JS approach using object styles
export const ButtonCSS = forwardRef<HTMLButtonElement, ButtonProps>(({ variant = "primary", size = "md", fullWidth = false, loading = false, leftIcon, rightIcon, children, disabled, className, style, ...props }, ref) => {
  const baseStyles: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "0.5rem",
    fontFamily: "inherit",
    fontWeight: 500,
    border: "none",
    borderRadius: "0.375rem",
    cursor: disabled || loading ? (loading ? "wait" : "not-allowed") : "pointer",
    transition: "all 0.2s ease-in-out",
    textDecoration: "none",
    whiteSpace: "nowrap",
    userSelect: "none",
    opacity: disabled ? 0.6 : 1,
    width: fullWidth ? "100%" : "auto",
  };

  const variantStyles: Record<ButtonVariant, React.CSSProperties> = {
    primary: {
      backgroundColor: "var(--color-primary)",
      color: "white",
    },
    secondary: {
      backgroundColor: "var(--color-background-secondary)",
      color: "var(--color-text)",
      border: "1px solid var(--color-border)",
    },
    outline: {
      backgroundColor: "transparent",
      color: "var(--color-primary)",
      border: "1px solid var(--color-primary)",
    },
    ghost: {
      backgroundColor: "transparent",
      color: "var(--color-text)",
    },
    danger: {
      backgroundColor: "var(--color-error)",
      color: "white",
    },
  };

  const sizeStyles: Record<ButtonSize, React.CSSProperties> = {
    sm: {
      padding: "0.25rem 0.5rem",
      fontSize: "0.875rem",
      minHeight: "32px",
    },
    md: {
      padding: "0.5rem 1rem",
      fontSize: "1rem",
      minHeight: "40px",
    },
    lg: {
      padding: "1rem 1.5rem",
      fontSize: "1.125rem",
      minHeight: "48px",
    },
  };

  const combinedStyles: React.CSSProperties = {
    ...baseStyles,
    ...variantStyles[variant],
    ...sizeStyles[size],
    ...style,
  };

  return (
    <button ref={ref} style={combinedStyles} disabled={disabled || loading} className={cn("button", `button-${variant}`, `button-${size}`, className)} {...props}>
      {loading && (
        <div
          style={{
            width: "16px",
            height: "16px",
            border: "2px solid transparent",
            borderTop: "2px solid currentColor",
            borderRadius: "50%",
            animation: "spin 1s linear infinite",
          }}
        />
      )}
      {!loading && leftIcon && <span>{leftIcon}</span>}
      <span>{children}</span>
      {!loading && rightIcon && <span>{rightIcon}</span>}
    </button>
  );
});

ButtonCSS.displayName = "ButtonCSS";

// Button group component
export interface ButtonGroupProps {
  children: React.ReactNode;
  className?: string;
  orientation?: "horizontal" | "vertical";
  spacing?: "none" | "sm" | "md" | "lg";
}

const ButtonGroupContainer = styled.div<{
  $orientation: "horizontal" | "vertical";
  $spacing: "none" | "sm" | "md" | "lg";
}>`
  display: flex;
  flex-direction: ${(props) => (props.$orientation === "vertical" ? "column" : "row")};

  ${(props) => {
    if (props.$spacing === "none") return "";

    const spacing = {
      sm: props.theme.spacing.sm,
      md: props.theme.spacing.md,
      lg: props.theme.spacing.lg,
    }[props.$spacing];

    return props.$orientation === "vertical"
      ? css`
          gap: ${spacing};
        `
      : css`
          gap: ${spacing};
        `;
  }}

  ${(props) =>
    props.$spacing === "none" &&
    props.$orientation === "horizontal" &&
    css`
      & > button:not(:first-child) {
        border-top-left-radius: 0;
        border-bottom-left-radius: 0;
        margin-left: -1px;
      }

      & > button:not(:last-child) {
        border-top-right-radius: 0;
        border-bottom-right-radius: 0;
      }
    `}
  
  ${(props) =>
    props.$spacing === "none" &&
    props.$orientation === "vertical" &&
    css`
      & > button:not(:first-child) {
        border-top-left-radius: 0;
        border-top-right-radius: 0;
        margin-top: -1px;
      }

      & > button:not(:last-child) {
        border-bottom-left-radius: 0;
        border-bottom-right-radius: 0;
      }
    `}
`;

export const ButtonGroup: React.FC<ButtonGroupProps> = ({ children, className, orientation = "horizontal", spacing = "sm" }) => {
  return (
    <ButtonGroupContainer $orientation={orientation} $spacing={spacing} className={cn("button-group", className)}>
      {children}
    </ButtonGroupContainer>
  );
};
