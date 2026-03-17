import { BrowserRouter, Routes, Route } from "react-router-dom"
import { AuthProvider } from "./context/AuthContext"

// Pages (on va les créer juste après)
import LoginPage from "./pages/LoginPage"
import RegisterPage from "./pages/RegisterPage"
import ProfilePage from "./pages/ProfilePage"
import UsersPage from "./pages/admin/UsersPage"

// Guards (on va les créer juste après)
import PrivateRoute from "./components/guards/PrivateRoute"
import AdminRoute from "./components/guards/AdminRoute"
import AccueilPage from "./pages/AccueilPage"

function App() {
  return (
    <AuthProvider>           {/* toute l'app a accès au contexte */}
      <BrowserRouter>
        <Routes>

          <Route path="/" element={<AccueilPage />} />

          {/* Routes publiques — accessibles à tous */}
          <Route path="/login"     element={<LoginPage />} />
          <Route path="/register"  element={<RegisterPage />} />

          {/* Routes privées — utilisateur connecté requis */}
          <Route element={<PrivateRoute />}>
            <Route path="/profil"  element={<ProfilePage />} />
          </Route>

          {/* Routes admin — rôle admin requis */}
          <Route element={<AdminRoute />}>
            <Route path="/admin/utilisateurs" element={<UsersPage />} />
          </Route>

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
