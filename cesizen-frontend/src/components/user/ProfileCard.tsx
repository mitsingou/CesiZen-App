import { useAuth } from "../../context/AuthContext"

function ProfileCard() {
  const { user } = useAuth()

  if (!user) return null

  return (
    <div className="bg-white rounded-xl shadow-md p-8 max-w-md mx-auto">
      
      {/* Photo de profil (à remplacer par une vraie upload) */}
      <div className="w-24 h-24 bg-brand-vert rounded-full mx-auto mb-6 flex items-center justify-center">
        <span className="text-3xl text-white font-bold">
          {user.prenom[0]}{user.nom}
        </span>
      </div>

      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-gray-800">
          {user.prenom} {user.nom}
        </h2>
        
        <p className="text-gray-600">{user.email}</p>

        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full text-sm font-medium mt-4">
          <span className={`px-3 py-1 rounded-full ${
            user.role === "admin" 
              ? "bg-brand-jaune text-black" 
              : "bg-green-100 text-green-800"
          }`}>
            {user.role === "admin" ? "🛠️ Administrateur" : "👤 Utilisateur"}
          </span>
        </div>

        <p className={`text-sm mt-4 ${
          user.actif ? "text-green-600" : "text-red-600"
        }`}>
          {user.actif ? "✅ Compte actif" : "❌ Compte désactivé"}
        </p>
      </div>
    </div>
  )
}

export default ProfileCard
