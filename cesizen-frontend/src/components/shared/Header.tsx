import { Link , useNavigate} from "react-router-dom"
import { useAuth } from "../../context/AuthContext"

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

    return (
        <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Logo CesiZen à gauche */}
          <Link to="/" className="flex items-center gap-3">
            <img 
              src="/logo.png" 
              alt="CesiZen" 
              className="h-12 w-auto" 
            />
          </Link>

          {/* Navigation selon le rôle */}
          {user ? (
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-700">
                Bonjour, {user.prenom}
              </span>
              <Link 
                to="/profil" 
                className="text-sm text-brand-vert hover:underline"
              >
                Profil
              </Link>
              {user.role === "admin" && (
                <Link 
                  to="/admin/utilisateurs" 
                  className="text-sm text-brand-jaune hover:underline"
                >
                  Admin
                </Link>
              )}
              <button
                onClick={handleLogout}
                className="text-sm text-gray-600 hover:text-brand-vert"
              >
                Déconnexion
              </button>
            </div>
          ) : (
            <div className="flex gap-4">
              <Link to="/login" className="text-sm text-brand-vert hover:underline">
                Connexion
              </Link>
              <Link to="/register" className="text-sm text-brand-jaune hover:underline">
                S'inscrire
              </Link>
            </div>
          )}

        </div>
      </div>
    </header>
  )
}

export default Header