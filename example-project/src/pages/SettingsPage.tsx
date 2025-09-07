import React from "react";
import styled from "styled-components";

const Container = styled.div`
  padding: ${(props) => props.theme.spacing.xl};
`;

export const SettingsPage: React.FC = () => {
  return (
    <Container>
      <h1>Settings Page</h1>
      <p>This page would contain application settings.</p>
    </Container>
  );
};
