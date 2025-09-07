import React from "react";
import styled from "styled-components";

const Container = styled.div`
  padding: ${(props) => props.theme.spacing.xl};
`;

export const UsersPage: React.FC = () => {
  return (
    <Container>
      <h1>Users Page</h1>
      <p>This page would contain user management functionality.</p>
    </Container>
  );
};
