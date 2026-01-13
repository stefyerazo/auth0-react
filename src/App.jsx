import { useAuth0 } from "@auth0/auth0-react";
import Navbar from "./components/Navbar";
import "./App.css";

function App() {
  const { isAuthenticated, isLoading, error } = useAuth0();

  if (isLoading) {
    return <div className="cargando">Cargando...</div>;
  }

  if (error) {
    console.log("Error:", error);
    return <div className="error">Error en la autenticación</div>;
  }

  return (
    <>
      <Navbar />

      <main className="main-content">
        <h1>Aplicación Autenticación</h1>
        {isAuthenticated ? (
          <p>Sesión iniciada ✅</p>
        ) : (
          <p>Inicia sesión para comenzar</p>
        )}
      </main>
    </>
  );
}

export default App;
