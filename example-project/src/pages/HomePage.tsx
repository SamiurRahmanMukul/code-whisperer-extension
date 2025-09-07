import { Button } from "@/components/UI/Button";
import { LoadingSpinner } from "@/components/UI/LoadingSpinner";
import { useAuth } from "@/hooks/useAuth";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import React from "react";
import styled from "styled-components";

const PageContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: ${(props) => props.theme.spacing.xl};
`;

const Hero = styled.section`
  text-align: center;
  margin-bottom: ${(props) => props.theme.spacing["3xl"]};
`;

const Title = styled.h1`
  font-size: ${(props) => props.theme.typography.fontSize["4xl"]};
  font-weight: ${(props) => props.theme.typography.fontWeight.bold};
  color: ${(props) => props.theme.colors.text};
  margin-bottom: ${(props) => props.theme.spacing.lg};
`;

const Subtitle = styled.p`
  font-size: ${(props) => props.theme.typography.fontSize.xl};
  color: ${(props) => props.theme.colors.textSecondary};
  margin-bottom: ${(props) => props.theme.spacing.xl};
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: ${(props) => props.theme.spacing.lg};
  margin-bottom: ${(props) => props.theme.spacing["3xl"]};
`;

const StatCard = styled.div`
  background-color: ${(props) => props.theme.colors.surface};
  border: 1px solid ${(props) => props.theme.colors.border};
  border-radius: ${(props) => props.theme.borderRadius.lg};
  padding: ${(props) => props.theme.spacing.xl};
  text-align: center;
  box-shadow: ${(props) => props.theme.shadows.sm};
  transition: ${(props) => props.theme.transitions.default};

  &:hover {
    box-shadow: ${(props) => props.theme.shadows.md};
    transform: translateY(-2px);
  }
`;

const StatIcon = styled.div`
  font-size: 3rem;
  margin-bottom: ${(props) => props.theme.spacing.md};
`;

const StatValue = styled.div`
  font-size: ${(props) => props.theme.typography.fontSize["2xl"]};
  font-weight: ${(props) => props.theme.typography.fontWeight.bold};
  color: ${(props) => props.theme.colors.primary};
  margin-bottom: ${(props) => props.theme.spacing.sm};
`;

const StatLabel = styled.div`
  font-size: ${(props) => props.theme.typography.fontSize.base};
  color: ${(props) => props.theme.colors.textSecondary};
`;

const FeaturesSection = styled.section`
  margin-bottom: ${(props) => props.theme.spacing["3xl"]};
`;

const SectionTitle = styled.h2`
  font-size: ${(props) => props.theme.typography.fontSize["2xl"]};
  font-weight: ${(props) => props.theme.typography.fontWeight.semibold};
  color: ${(props) => props.theme.colors.text};
  text-align: center;
  margin-bottom: ${(props) => props.theme.spacing.xl};
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: ${(props) => props.theme.spacing.lg};
`;

const FeatureCard = styled.div`
  background-color: ${(props) => props.theme.colors.surface};
  border: 1px solid ${(props) => props.theme.colors.border};
  border-radius: ${(props) => props.theme.borderRadius.lg};
  padding: ${(props) => props.theme.spacing.xl};
  box-shadow: ${(props) => props.theme.shadows.sm};
`;

const FeatureIcon = styled.div`
  font-size: 2rem;
  margin-bottom: ${(props) => props.theme.spacing.md};
`;

const FeatureTitle = styled.h3`
  font-size: ${(props) => props.theme.typography.fontSize.lg};
  font-weight: ${(props) => props.theme.typography.fontWeight.semibold};
  color: ${(props) => props.theme.colors.text};
  margin-bottom: ${(props) => props.theme.spacing.sm};
`;

const FeatureDescription = styled.p`
  color: ${(props) => props.theme.colors.textSecondary};
  line-height: ${(props) => props.theme.typography.lineHeight.relaxed};
`;

const ActionsSection = styled.section`
  text-align: center;
  background-color: ${(props) => props.theme.colors.backgroundSecondary};
  border-radius: ${(props) => props.theme.borderRadius.xl};
  padding: ${(props) => props.theme.spacing["3xl"]};
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: ${(props) => props.theme.spacing.md};
  justify-content: center;
  flex-wrap: wrap;
  margin-top: ${(props) => props.theme.spacing.xl};
`;

export const HomePage: React.FC = () => {
  const { user, isLoading } = useAuth();
  const [visitCount, setVisitCount] = useLocalStorage("homepage-visits", 0);

  React.useEffect(() => {
    setVisitCount((prev) => prev + 1);
  }, [setVisitCount]);

  if (isLoading) {
    return (
      <PageContainer>
        <div style={{ textAlign: "center", padding: "4rem 0" }}>
          <LoadingSpinner size="lg" />
          <p style={{ marginTop: "1rem" }}>Loading dashboard...</p>
        </div>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <Hero>
        <Title>Welcome to Code Whisperer Example</Title>
        <Subtitle>A comprehensive React + TypeScript application demonstrating various patterns and best practices for the Code Whisperer extension.</Subtitle>
        {user && (
          <p style={{ fontSize: "1.125rem", marginBottom: "2rem" }}>
            Hello, <strong>{user.name}</strong>! You've visited this page {visitCount} times.
          </p>
        )}
      </Hero>

      <StatsGrid>
        <StatCard>
          <StatIcon>👥</StatIcon>
          <StatValue>1,234</StatValue>
          <StatLabel>Active Users</StatLabel>
        </StatCard>
        <StatCard>
          <StatIcon>📦</StatIcon>
          <StatValue>5,678</StatValue>
          <StatLabel>Products</StatLabel>
        </StatCard>
        <StatCard>
          <StatIcon>🛒</StatIcon>
          <StatValue>890</StatValue>
          <StatLabel>Orders Today</StatLabel>
        </StatCard>
        <StatCard>
          <StatIcon>💰</StatIcon>
          <StatValue>$12,345</StatValue>
          <StatLabel>Revenue</StatLabel>
        </StatCard>
      </StatsGrid>

      <FeaturesSection>
        <SectionTitle>Extension Features Demonstrated</SectionTitle>
        <FeaturesGrid>
          <FeatureCard>
            <FeatureIcon>🔍</FeatureIcon>
            <FeatureTitle>Pattern Detection</FeatureTitle>
            <FeatureDescription>This project showcases various import patterns, component structures, and coding styles that the Code Whisperer extension can analyze and learn from.</FeatureDescription>
          </FeatureCard>
          <FeatureCard>
            <FeatureIcon>🎨</FeatureIcon>
            <FeatureTitle>Styling Patterns</FeatureTitle>
            <FeatureDescription>Multiple styling approaches including styled-components, CSS modules, and utility classes to test different pattern recognition scenarios.</FeatureDescription>
          </FeatureCard>
          <FeatureCard>
            <FeatureIcon>🔧</FeatureIcon>
            <FeatureTitle>Custom Hooks</FeatureTitle>
            <FeatureDescription>Various custom React hooks demonstrating different patterns for state management, API calls, and side effects.</FeatureDescription>
          </FeatureCard>
          <FeatureCard>
            <FeatureIcon>📡</FeatureIcon>
            <FeatureTitle>API Integration</FeatureTitle>
            <FeatureDescription>Comprehensive API layer with different service patterns, error handling, and authentication flows.</FeatureDescription>
          </FeatureCard>
          <FeatureCard>
            <FeatureIcon>🧩</FeatureIcon>
            <FeatureTitle>Component Patterns</FeatureTitle>
            <FeatureDescription>Various React component patterns including compound components, render props, and different composition strategies.</FeatureDescription>
          </FeatureCard>
          <FeatureCard>
            <FeatureIcon>🛠️</FeatureIcon>
            <FeatureTitle>Utility Functions</FeatureTitle>
            <FeatureDescription>Rich collection of utility functions, helpers, and validation logic demonstrating different functional programming patterns.</FeatureDescription>
          </FeatureCard>
        </FeaturesGrid>
      </FeaturesSection>

      <ActionsSection>
        <SectionTitle>Get Started</SectionTitle>
        <p style={{ fontSize: "1.125rem", marginBottom: "2rem", color: "var(--color-text-secondary)" }}>Explore the different sections to see various coding patterns in action.</p>
        <ButtonGroup>
          <Button variant="primary" size="lg">
            View Users
          </Button>
          <Button variant="outline" size="lg">
            Browse Products
          </Button>
          <Button variant="secondary" size="lg">
            Settings
          </Button>
        </ButtonGroup>
      </ActionsSection>
    </PageContainer>
  );
};
