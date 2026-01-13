// src/components/Navbar.jsx
import { useAuth0 } from "@auth0/auth0-react";
import LoginButton from "./LoginButton";
import LogoutButton from "./LogoutButton";
import Profile from "./Profile";

function Navbar() {
  const { isAuthenticated, isLoading } = useAuth0();

  return (
    <nav className="navbar">
      <div className="navbar__brand">Aplicación Auth0</div>

      <div className="navbar__right">
        {isLoading ? (
          <span>Cargando...</span>
        ) : isAuthenticated ? (
          <>
            <Profile />
            <LogoutButton />
          </>
        ) : (
          <LoginButton />
        )}
      </div>
    </nav>
  );
}

export default Navbar;
