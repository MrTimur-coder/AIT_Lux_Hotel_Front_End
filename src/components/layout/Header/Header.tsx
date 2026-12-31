import { NAVIGATION_MENU_ROUTES, ROUTES } from "../../../constants/routes";
import { useCurrentUser } from "../../../context/useCurrentUser";
import { HeaderComponent, Nav, StyledNavLink } from "./styles";

function Header() {
  const { user } = useCurrentUser();

  return (
    <HeaderComponent>
      <strong>AIT Lux Hotel</strong>
      <Nav>
        {Object.entries(NAVIGATION_MENU_ROUTES).map(([name, path]) => (
          <StyledNavLink key={path} to={path}>
            {name}
          </StyledNavLink>
        ))}
        {user?.userType === "ADMIN" && (
          <StyledNavLink to={ROUTES.ADMIN}>Admin</StyledNavLink>
        )}
        {user ? (
          <StyledNavLink to={ROUTES.PROFILE}>{user.name}</StyledNavLink>
        ) : (
          <StyledNavLink to={ROUTES.LOGIN}>Login</StyledNavLink>
        )}
      </Nav>
    </HeaderComponent>
  );
}

export default Header;
