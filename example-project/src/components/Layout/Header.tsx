import { Button } from "@/components/UI/Button";
import { User } from "@/types";
import { cn } from "@/utils/helpers";
import React from "react";
import styled from "styled-components";

const HeaderContainer = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${(props) => props.theme.spacing.md} ${(props) => props.theme.spacing.lg};
  background-color: ${(props) => props.theme.colors.surface};
  border-bottom: 1px solid ${(props) => props.theme.colors.border};
  box-shadow: ${(props) => props.theme.shadows.sm};
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: ${(props) => props.theme.spacing.sm};
  font-size: ${(props) => props.theme.typography.fontSize.xl};
  font-weight: ${(props) => props.theme.typography.fontWeight.bold};
  color: ${(props) => props.theme.colors.primary};
`;

const Navigation = styled.nav`
  display: flex;
  align-items: center;
  gap: ${(props) => props.theme.spacing.md};
`;

const UserSection = styled.div`
  display: flex;
  align-items: center;
  gap: ${(props) => props.theme.spacing.md};
`;

const UserInfo = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: ${(props) => props.theme.spacing.xs};
`;

const UserName = styled.span`
  font-weight: ${(props) => props.theme.typography.fontWeight.medium};
  color: ${(props) => props.theme.colors.text};
`;

const UserRole = styled.span`
  font-size: ${(props) => props.theme.typography.fontSize.sm};
  color: ${(props) => props.theme.colors.textSecondary};
  text-transform: capitalize;
`;

const Avatar = styled.img`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid ${(props) => props.theme.colors.border};
`;

const ThemeToggle = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border: none;
  border-radius: 50%;
  background-color: ${(props) => props.theme.colors.backgroundSecondary};
  color: ${(props) => props.theme.colors.text};
  cursor: pointer;
  transition: ${(props) => props.theme.transitions.default};

  &:hover {
    background-color: ${(props) => props.theme.colors.border};
  }
`;

export interface HeaderProps {
  user?: User | null;
  theme?: "light" | "dark";
  onThemeToggle?: () => void;
  className?: string;
}

export const Header: React.FC<HeaderProps> = ({ user, theme = "light", onThemeToggle, className }) => {
  return (
    <HeaderContainer className={cn("header", className)}>
      <Logo>
        <span>🧠</span>
        Code Whisperer Example
      </Logo>

      <Navigation>
        <Button variant="ghost" size="sm">
          Dashboard
        </Button>
        <Button variant="ghost" size="sm">
          Users
        </Button>
        <Button variant="ghost" size="sm">
          Products
        </Button>
        <Button variant="ghost" size="sm">
          Settings
        </Button>
      </Navigation>

      <UserSection>
        <ThemeToggle onClick={onThemeToggle} title="Toggle theme">
          {theme === "light" ? "🌙" : "☀️"}
        </ThemeToggle>

        {user ? (
          <>
            <UserInfo>
              <UserName>{user.name}</UserName>
              <UserRole>{user.role}</UserRole>
            </UserInfo>
            <Avatar src={user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=3b82f6&color=fff`} alt={user.name} />
          </>
        ) : (
          <Button variant="primary" size="sm">
            Sign In
          </Button>
        )}
      </UserSection>
    </HeaderContainer>
  );
};
