import { BrowserRouter, Routes, Route } from "react-router-dom";


import LoginPage from "./pages/LoginPage";
import AdminPage from "./pages/AdminPage";
import VigilantePage from "./pages/VigilantePage";
import UsuarioPage from "./pages/UsuarioPages";
import RegisterPage from "./pages/RegisterPage";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/vigilante" element={<VigilantePage />} />
        <Route path="/usuario" element={<UsuarioPage />} />
        <Route path="/registerPage" element={<RegisterPage />} />
      </Routes>
    </BrowserRouter>
  );
}


<Route
  path="/register"
  element={<RegisterPage />}
/>




export default App;