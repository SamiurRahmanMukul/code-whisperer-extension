import { createGlobalStyle } from "styled-components";

export const GlobalStyles = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    font-size: 16px;
    line-height: 1.5;
  }

  body {
    font-family: ${(props) => props.theme.typography.fontFamily.sans.join(", ")};
    font-size: ${(props) => props.theme.typography.fontSize.base};
    font-weight: ${(props) => props.theme.typography.fontWeight.normal};
    line-height: ${(props) => props.theme.typography.lineHeight.normal};
    color: ${(props) => props.theme.colors.text};
    background-color: ${(props) => props.theme.colors.background};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  h1, h2, h3, h4, h5, h6 {
    font-weight: ${(props) => props.theme.typography.fontWeight.semibold};
    line-height: ${(props) => props.theme.typography.lineHeight.tight};
    margin-bottom: ${(props) => props.theme.spacing.md};
  }

  h1 {
    font-size: ${(props) => props.theme.typography.fontSize["3xl"]};
  }

  h2 {
    font-size: ${(props) => props.theme.typography.fontSize["2xl"]};
  }

  h3 {
    font-size: ${(props) => props.theme.typography.fontSize.xl};
  }

  h4 {
    font-size: ${(props) => props.theme.typography.fontSize.lg};
  }

  h5 {
    font-size: ${(props) => props.theme.typography.fontSize.base};
  }

  h6 {
    font-size: ${(props) => props.theme.typography.fontSize.sm};
  }

  p {
    margin-bottom: ${(props) => props.theme.spacing.md};
  }

  a {
    color: ${(props) => props.theme.colors.primary};
    text-decoration: none;
    transition: ${(props) => props.theme.transitions.default};

    &:hover {
      color: ${(props) => props.theme.colors.primaryHover};
      text-decoration: underline;
    }
  }

  button {
    font-family: inherit;
    font-size: inherit;
    cursor: pointer;
    border: none;
    background: none;
    transition: ${(props) => props.theme.transitions.default};

    &:disabled {
      cursor: not-allowed;
      opacity: 0.6;
    }
  }

  input, textarea, select {
    font-family: inherit;
    font-size: inherit;
    border: 1px solid ${(props) => props.theme.colors.border};
    border-radius: ${(props) => props.theme.borderRadius.md};
    padding: ${(props) => props.theme.spacing.sm} ${(props) => props.theme.spacing.md};
    transition: ${(props) => props.theme.transitions.default};

    &:focus {
      outline: none;
      border-color: ${(props) => props.theme.colors.primary};
      box-shadow: 0 0 0 3px ${(props) => props.theme.colors.primary}20;
    }

    &:disabled {
      background-color: ${(props) => props.theme.colors.backgroundSecondary};
      cursor: not-allowed;
    }
  }

  code {
    font-family: ${(props) => props.theme.typography.fontFamily.mono.join(", ")};
    font-size: 0.875em;
    background-color: ${(props) => props.theme.colors.backgroundSecondary};
    padding: 0.125rem 0.25rem;
    border-radius: ${(props) => props.theme.borderRadius.sm};
  }

  pre {
    font-family: ${(props) => props.theme.typography.fontFamily.mono.join(", ")};
    background-color: ${(props) => props.theme.colors.backgroundSecondary};
    padding: ${(props) => props.theme.spacing.md};
    border-radius: ${(props) => props.theme.borderRadius.md};
    overflow-x: auto;
    margin-bottom: ${(props) => props.theme.spacing.md};
  }

  ul, ol {
    margin-bottom: ${(props) => props.theme.spacing.md};
    padding-left: ${(props) => props.theme.spacing.lg};
  }

  li {
    margin-bottom: ${(props) => props.theme.spacing.xs};
  }

  img {
    max-width: 100%;
    height: auto;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    margin-bottom: ${(props) => props.theme.spacing.md};
  }

  th, td {
    text-align: left;
    padding: ${(props) => props.theme.spacing.sm} ${(props) => props.theme.spacing.md};
    border-bottom: 1px solid ${(props) => props.theme.colors.border};
  }

  th {
    font-weight: ${(props) => props.theme.typography.fontWeight.semibold};
    background-color: ${(props) => props.theme.colors.backgroundSecondary};
  }

  /* Scrollbar styles */
  ::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }

  ::-webkit-scrollbar-track {
    background: ${(props) => props.theme.colors.backgroundSecondary};
  }

  ::-webkit-scrollbar-thumb {
    background: ${(props) => props.theme.colors.border};
    border-radius: ${(props) => props.theme.borderRadius.full};
  }

  ::-webkit-scrollbar-thumb:hover {
    background: ${(props) => props.theme.colors.borderHover};
  }
`;
