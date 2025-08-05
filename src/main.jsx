import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sheet from "./component/sheet/Sheet.jsx";
import DashboardPage from "./component/dashborad/DashboardPage.jsx";
import LoginPage from "./component/dashborad/LoginPage.jsx";

function App() {
  // Cek apakah sudah ada status login di localStorage saat aplikasi dimuat
  const [isAuthenticated, setIsAuthenticated] = useState(
    localStorage.getItem("isAuthenticated") === "true"
  );

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    setIsAuthenticated(false);
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Sheet />} />

        {/* Rute Dashboard yang dilindungi */}
        <Route
          path="/dashboard"
          element={
            isAuthenticated ? (
              <DashboardPage onLogout={handleLogout} /> // Kirim fungsi logout ke DashboardPage
            ) : (
              <LoginPage onLoginSuccess={handleLoginSuccess} />
            )
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App /> {/* Render komponen App */}
  </StrictMode>
);
