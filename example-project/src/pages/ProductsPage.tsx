import React from "react";
import styled from "styled-components";

const Container = styled.div`
  padding: ${(props) => props.theme.spacing.xl};
`;

export const ProductsPage: React.FC = () => {
  return (
    <Container>
      <h1>Products Page</h1>
      <p>This page would contain product management functionality.</p>
    </Container>
  );
};
