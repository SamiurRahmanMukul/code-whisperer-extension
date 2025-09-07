import { cn } from "@/utils/helpers";
import React from "react";
import { NavLink } from "react-router-dom";
import styled from "styled-components";

const SidebarContainer = styled.aside`
  width: 250px;
  min-height: 100vh;
  background-color: ${(props) => props.theme.colors.surface};
  border-right: 1px solid ${(props) => props.theme.colors.border};
  padding: ${(props) => props.theme.spacing.lg} 0;
`;

const SidebarSection = styled.div`
  margin-bottom: ${(props) => props.theme.spacing.xl};
`;

const SectionTitle = styled.h3`
  font-size: ${(props) => props.theme.typography.fontSize.sm};
  font-weight: ${(props) => props.theme.typography.fontWeight.semibold};
  color: ${(props) => props.theme.colors.textSecondary};
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin: 0 0 ${(props) => props.theme.spacing.md} 0;
  padding: 0 ${(props) => props.theme.spacing.lg};
`;

const NavList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
`;

const NavItem = styled.li`
  margin: 0;
`;

const StyledNavLink = styled(NavLink)`
  display: flex;
  align-items: center;
  gap: ${(props) => props.theme.spacing.sm};
  padding: ${(props) => props.theme.spacing.sm} ${(props) => props.theme.spacing.lg};
  color: ${(props) => props.theme.colors.text};
  text-decoration: none;
  font-weight: ${(props) => props.theme.typography.fontWeight.medium};
  transition: ${(props) => props.theme.transitions.default};
  border-right: 3px solid transparent;

  &:hover {
    background-color: ${(props) => props.theme.colors.backgroundSecondary};
    color: ${(props) => props.theme.colors.primary};
  }

  &.active {
    background-color: ${(props) => props.theme.colors.primary}10;
    color: ${(props) => props.theme.colors.primary};
    border-right-color: ${(props) => props.theme.colors.primary};
  }
`;

const NavIcon = styled.span`
  font-size: ${(props) => props.theme.typography.fontSize.lg};
  width: 20px;
  text-align: center;
`;

const NavText = styled.span`
  flex: 1;
`;

const Badge = styled.span`
  background-color: ${(props) => props.theme.colors.primary};
  color: white;
  font-size: ${(props) => props.theme.typography.fontSize.xs};
  font-weight: ${(props) => props.theme.typography.fontWeight.bold};
  padding: 2px 6px;
  border-radius: ${(props) => props.theme.borderRadius.full};
  min-width: 18px;
  text-align: center;
`;

interface NavItemData {
  to: string;
  icon: string;
  label: string;
  badge?: number;
}

const mainNavItems: NavItemData[] = [
  { to: "/", icon: "🏠", label: "Dashboard" },
  { to: "/users", icon: "👥", label: "Users", badge: 12 },
  { to: "/products", icon: "📦", label: "Products" },
  { to: "/orders", icon: "🛒", label: "Orders", badge: 3 },
  { to: "/analytics", icon: "📊", label: "Analytics" },
];

const settingsNavItems: NavItemData[] = [
  { to: "/settings", icon: "⚙️", label: "Settings" },
  { to: "/profile", icon: "👤", label: "Profile" },
  { to: "/help", icon: "❓", label: "Help & Support" },
];

export interface SidebarProps {
  className?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({ className }) => {
  return (
    <SidebarContainer className={cn("sidebar", className)}>
      <SidebarSection>
        <SectionTitle>Main</SectionTitle>
        <NavList>
          {mainNavItems.map((item) => (
            <NavItem key={item.to}>
              <StyledNavLink to={item.to}>
                <NavIcon>{item.icon}</NavIcon>
                <NavText>{item.label}</NavText>
                {item.badge && <Badge>{item.badge}</Badge>}
              </StyledNavLink>
            </NavItem>
          ))}
        </NavList>
      </SidebarSection>

      <SidebarSection>
        <SectionTitle>Account</SectionTitle>
        <NavList>
          {settingsNavItems.map((item) => (
            <NavItem key={item.to}>
              <StyledNavLink to={item.to}>
                <NavIcon>{item.icon}</NavIcon>
                <NavText>{item.label}</NavText>
                {item.badge && <Badge>{item.badge}</Badge>}
              </StyledNavLink>
            </NavItem>
          ))}
        </NavList>
      </SidebarSection>
    </SidebarContainer>
  );
};
