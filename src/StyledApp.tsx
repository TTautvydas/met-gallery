import styled from "styled-components";
import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
body {
  background-color: rgba(40, 42,53, 1);
  
  font-family: "Josefin Sans", sans-serif;
  font-optical-sizing: auto;
  font-weight: 200;
  font-style: normal;
}
`;

export const StyledImage = styled.img`
  border-radius: 4px;
  max-width: 20%;
  height: auto;
`;
