import styled from "@emotion/styled";

import { keyframes } from "@emotion/react";

const spin = keyframes`
to {
    transform: rotate(360deg); 
}`;

export const SpinnerComponent = styled.div`
  width: 48px;
  height: 48px;
  margin: 40px auto;
  border: 5px solid var(--accent-bg);
  border-top-color: var(--accent);
  border-radius: 50%;
  animation: ${spin} 1s linear infinite;
`;
