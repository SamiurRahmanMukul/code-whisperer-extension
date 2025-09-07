import { theme } from "@/styles/theme";
import { fireEvent, render, screen } from "@testing-library/react";
import { ThemeProvider } from "styled-components";
import { describe, expect, it, vi } from "vitest";
import { Button, ButtonGroup } from "./Button";

// Test wrapper component
const TestWrapper = ({ children }: { children: React.ReactNode }) => <ThemeProvider theme={theme}>{children}</ThemeProvider>;

describe("Button Component", () => {
  it("renders with default props", () => {
    render(
      <TestWrapper>
        <Button>Click me</Button>
      </TestWrapper>
    );

    const button = screen.getByRole("button", { name: /click me/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveClass("button");
  });

  it("renders different variants correctly", () => {
    const { rerender } = render(
      <TestWrapper>
        <Button variant="primary">Primary</Button>
      </TestWrapper>
    );

    let button = screen.getByRole("button");
    expect(button).toBeInTheDocument();

    rerender(
      <TestWrapper>
        <Button variant="secondary">Secondary</Button>
      </TestWrapper>
    );

    button = screen.getByRole("button");
    expect(button).toBeInTheDocument();

    rerender(
      <TestWrapper>
        <Button variant="outline">Outline</Button>
      </TestWrapper>
    );

    button = screen.getByRole("button");
    expect(button).toBeInTheDocument();
  });

  it("renders different sizes correctly", () => {
    const { rerender } = render(
      <TestWrapper>
        <Button size="sm">Small</Button>
      </TestWrapper>
    );

    let button = screen.getByRole("button");
    expect(button).toBeInTheDocument();

    rerender(
      <TestWrapper>
        <Button size="md">Medium</Button>
      </TestWrapper>
    );

    button = screen.getByRole("button");
    expect(button).toBeInTheDocument();

    rerender(
      <TestWrapper>
        <Button size="lg">Large</Button>
      </TestWrapper>
    );

    button = screen.getByRole("button");
    expect(button).toBeInTheDocument();
  });

  it("handles click events", () => {
    const handleClick = vi.fn();

    render(
      <TestWrapper>
        <Button onClick={handleClick}>Click me</Button>
      </TestWrapper>
    );

    const button = screen.getByRole("button");
    fireEvent.click(button);

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("shows loading state correctly", () => {
    render(
      <TestWrapper>
        <Button loading>Loading</Button>
      </TestWrapper>
    );

    const button = screen.getByRole("button");
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("disabled");
  });

  it("renders with icons", () => {
    render(
      <TestWrapper>
        <Button leftIcon={<span data-testid="left-icon">←</span>} rightIcon={<span data-testid="right-icon">→</span>}>
          With Icons
        </Button>
      </TestWrapper>
    );

    expect(screen.getByTestId("left-icon")).toBeInTheDocument();
    expect(screen.getByTestId("right-icon")).toBeInTheDocument();
  });

  it("supports full width", () => {
    render(
      <TestWrapper>
        <Button fullWidth>Full Width</Button>
      </TestWrapper>
    );

    const button = screen.getByRole("button");
    expect(button).toBeInTheDocument();
  });

  it("forwards ref correctly", () => {
    const ref = vi.fn();

    render(
      <TestWrapper>
        <Button ref={ref}>Ref Button</Button>
      </TestWrapper>
    );

    expect(ref).toHaveBeenCalled();
  });
});

describe("ButtonGroup Component", () => {
  it("renders children correctly", () => {
    render(
      <TestWrapper>
        <ButtonGroup>
          <Button>First</Button>
          <Button>Second</Button>
          <Button>Third</Button>
        </ButtonGroup>
      </TestWrapper>
    );

    expect(screen.getByRole("button", { name: /first/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /second/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /third/i })).toBeInTheDocument();
  });

  it("applies correct orientation", () => {
    const { rerender } = render(
      <TestWrapper>
        <ButtonGroup orientation="horizontal">
          <Button>Button 1</Button>
          <Button>Button 2</Button>
        </ButtonGroup>
      </TestWrapper>
    );

    let group = screen.getByRole("button", { name: /button 1/i }).parentElement;
    expect(group).toHaveClass("button-group");

    rerender(
      <TestWrapper>
        <ButtonGroup orientation="vertical">
          <Button>Button 1</Button>
          <Button>Button 2</Button>
        </ButtonGroup>
      </TestWrapper>
    );

    group = screen.getByRole("button", { name: /button 1/i }).parentElement;
    expect(group).toHaveClass("button-group");
  });
});
