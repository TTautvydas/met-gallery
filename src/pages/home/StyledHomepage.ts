import styled from "styled-components";

export const StyledDivWrapper = styled.div.attrs(() => ({ tabIndex: 0 }))`
  margin-top: 40px;
  margin-bottom: 40px;
  padding-top: 50px;
  padding-bottom: 50px;
  background: lightsteelblue;
  font-style: italic;

  h1,
  h2,
  h3,
  img {
    margin-left: 200px;
  }
`;

export const StyledImage = styled.img`
  border-radius: 4px;
  max-width: 20%;
  height: auto;
`;
