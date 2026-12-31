import styled from "@emotion/styled";

import { NavLink } from "react-router";

export const HeaderComponent = styled.header`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 20px 40px;
  border-bottom: 1px solid var(--border);
`;

export const Nav = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
`;

export const StyledNavLink = styled(NavLink)`
  color: var(--text);
  text-decoration: none;

  &.active {
    color: var(--accent);
  }
`;
