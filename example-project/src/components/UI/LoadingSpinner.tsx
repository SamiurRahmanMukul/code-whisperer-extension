import { cn } from "@/utils/helpers";
import React from "react";
import styled, { keyframes } from "styled-components";

// Keyframe animations
const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
`;

const bounce = keyframes`
  0%, 80%, 100% { transform: scale(0); }
  40% { transform: scale(1); }
`;

const wave = keyframes`
  0%, 60%, 100% { transform: initial; }
  30% { transform: translateY(-15px); }
`;

// Styled components for different spinner types
const SpinnerContainer = styled.div<{ $size: SpinnerSize; $color?: string }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;

  ${(props) => {
    const sizes = {
      sm: "16px",
      md: "24px",
      lg: "32px",
      xl: "48px",
    };
    return `width: ${sizes[props.$size]}; height: ${sizes[props.$size]};`;
  }}
`;

const CircularSpinner = styled.div<{ $size: SpinnerSize; $color?: string }>`
  width: 100%;
  height: 100%;
  border: 2px solid transparent;
  border-top: 2px solid ${(props) => props.$color || props.theme.colors.primary};
  border-radius: 50%;
  animation: ${spin} 1s linear infinite;
`;

const DotsContainer = styled.div`
  display: flex;
  gap: 4px;
  align-items: center;
`;

const Dot = styled.div<{ $delay: number; $color?: string }>`
  width: 8px;
  height: 8px;
  background-color: ${(props) => props.$color || props.theme.colors.primary};
  border-radius: 50%;
  animation: ${bounce} 1.4s ease-in-out infinite both;
  animation-delay: ${(props) => props.$delay}s;
`;

const BarsContainer = styled.div`
  display: flex;
  gap: 2px;
  align-items: center;
  height: 100%;
`;

const Bar = styled.div<{ $delay: number; $color?: string }>`
  width: 4px;
  height: 100%;
  background-color: ${(props) => props.$color || props.theme.colors.primary};
  animation: ${wave} 1.2s ease-in-out infinite;
  animation-delay: ${(props) => props.$delay}s;
`;

const PulseSpinner = styled.div<{ $color?: string }>`
  width: 100%;
  height: 100%;
  background-color: ${(props) => props.$color || props.theme.colors.primary};
  border-radius: 50%;
  animation: ${pulse} 1.5s ease-in-out infinite;
`;

// Types
export type SpinnerSize = "sm" | "md" | "lg" | "xl";
export type SpinnerType = "circular" | "dots" | "bars" | "pulse";

export interface LoadingSpinnerProps {
  size?: SpinnerSize;
  type?: SpinnerType;
  color?: string;
  className?: string;
  label?: string;
}

// Main LoadingSpinner component
export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ size = "md", type = "circular", color, className, label }) => {
  const renderSpinner = () => {
    switch (type) {
      case "circular":
        return <CircularSpinner $size={size} $color={color} />;

      case "dots":
        return (
          <DotsContainer>
            <Dot $delay={0} $color={color} />
            <Dot $delay={0.16} $color={color} />
            <Dot $delay={0.32} $color={color} />
          </DotsContainer>
        );

      case "bars":
        return (
          <BarsContainer>
            <Bar $delay={0} $color={color} />
            <Bar $delay={0.1} $color={color} />
            <Bar $delay={0.2} $color={color} />
            <Bar $delay={0.3} $color={color} />
            <Bar $delay={0.4} $color={color} />
          </BarsContainer>
        );

      case "pulse":
        return <PulseSpinner $color={color} />;

      default:
        return <CircularSpinner $size={size} $color={color} />;
    }
  };

  return (
    <SpinnerContainer $size={size} $color={color} className={cn("loading-spinner", `spinner-${type}`, `spinner-${size}`, className)} role="status" aria-label={label || "Loading"}>
      {renderSpinner()}
      {label && <span className="sr-only">{label}</span>}
    </SpinnerContainer>
  );
};

// Full page loading overlay
const OverlayContainer = styled.div<{ $blur?: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(255, 255, 255, 0.8);
  backdrop-filter: ${(props) => (props.$blur ? "blur(4px)" : "none")};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${(props) => props.theme.spacing.md};
  z-index: ${(props) => props.theme.zIndex.modal};
`;

const LoadingText = styled.div`
  font-size: ${(props) => props.theme.typography.fontSize.lg};
  font-weight: ${(props) => props.theme.typography.fontWeight.medium};
  color: ${(props) => props.theme.colors.text};
  text-align: center;
`;

export interface LoadingOverlayProps {
  isVisible: boolean;
  message?: string;
  spinnerProps?: Omit<LoadingSpinnerProps, "className">;
  blur?: boolean;
  className?: string;
}

export const LoadingOverlay: React.FC<LoadingOverlayProps> = ({ isVisible, message = "Loading...", spinnerProps = {}, blur = true, className }) => {
  if (!isVisible) return null;

  return (
    <OverlayContainer $blur={blur} className={cn("loading-overlay", className)}>
      <LoadingSpinner size="lg" {...spinnerProps} />
      {message && <LoadingText>{message}</LoadingText>}
    </OverlayContainer>
  );
};

// Inline loading component for buttons or small areas
const InlineContainer = styled.div`
  display: inline-flex;
  align-items: center;
  gap: ${(props) => props.theme.spacing.sm};
`;

export interface InlineLoadingProps {
  message?: string;
  spinnerProps?: Omit<LoadingSpinnerProps, "className">;
  className?: string;
}

export const InlineLoading: React.FC<InlineLoadingProps> = ({ message, spinnerProps = {}, className }) => {
  return (
    <InlineContainer className={cn("inline-loading", className)}>
      <LoadingSpinner size="sm" {...spinnerProps} />
      {message && <span>{message}</span>}
    </InlineContainer>
  );
};

// Skeleton loading component
const SkeletonBase = styled.div<{
  $width?: string;
  $height?: string;
  $borderRadius?: string;
}>`
  background: linear-gradient(90deg, ${(props) => props.theme.colors.backgroundSecondary} 25%, ${(props) => props.theme.colors.border} 50%, ${(props) => props.theme.colors.backgroundSecondary} 75%);
  background-size: 200% 100%;
  animation: ${keyframes`
    0% { background-position: 200% 0; }
    100% { background-position: -200% 0; }
  `} 1.5s ease-in-out infinite;

  width: ${(props) => props.$width || "100%"};
  height: ${(props) => props.$height || "1rem"};
  border-radius: ${(props) => props.$borderRadius || props.theme.borderRadius.md};
`;

export interface SkeletonProps {
  width?: string;
  height?: string;
  borderRadius?: string;
  className?: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({ width, height, borderRadius, className }) => {
  return <SkeletonBase $width={width} $height={height} $borderRadius={borderRadius} className={cn("skeleton", className)} role="status" aria-label="Loading content" />;
};

// Skeleton variants
export const SkeletonText: React.FC<{ lines?: number; className?: string }> = ({ lines = 3, className }) => {
  return (
    <div className={cn("skeleton-text", className)}>
      {Array.from({ length: lines }, (_, i) => (
        <Skeleton key={i} height="1rem" width={i === lines - 1 ? "60%" : "100%"} className="mb-2" />
      ))}
    </div>
  );
};

export const SkeletonCard: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <div className={cn("skeleton-card", "p-4 border rounded-lg", className)}>
      <Skeleton height="200px" className="mb-4" />
      <Skeleton height="1.5rem" width="80%" className="mb-2" />
      <SkeletonText lines={2} />
    </div>
  );
};

export const SkeletonAvatar: React.FC<{
  size?: SpinnerSize;
  className?: string;
}> = ({ size = "md", className }) => {
  const sizes = {
    sm: "32px",
    md: "48px",
    lg: "64px",
    xl: "96px",
  };

  return <Skeleton width={sizes[size]} height={sizes[size]} borderRadius="50%" className={cn("skeleton-avatar", className)} />;
};
