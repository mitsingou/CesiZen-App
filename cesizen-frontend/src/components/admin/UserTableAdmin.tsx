const utilisateursProvisoires = [
  { id: 1, nom: "Mitsingou", prenom: "Claude", email: "claude.mitsingou@example.com" , role: "utilisateur", actif: true   }, 
    { id: 2, nom: "Mitsingou", prenom: "Patrick", email: "patrick.mitsingou@example.com", role: "administrateur", actif: true },
    { id: 3, nom: "Jeanne", prenom: "Philippe", email: "philippe.jeanne@example.com", role: "utilisateur", actif: false }
]

const UserTable = () => {
    return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      <table className="w-full">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nom</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Rôle</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Statut</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {utilisateursProvisoires.map((user) => (
            <tr key={user.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 font-medium">{user.prenom} {user.nom}</td>
              <td className="px-6 py-4 text-sm text-gray-900">{user.email}</td>
              <td className="px-6 py-4">
                <span className={`px-2 py-1 text-xs rounded-full ${
                  user.role === "administrateur" ? "bg-brand-jaune text-black" : "bg-green-100 text-green-800"
                }`}>
                  {user.role}
                </span>
              </td>
              <td className="px-6 py-4">
                <span className={`px-2 py-1 text-xs rounded-full ${
                  user.actif ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                }`}>
                  {user.actif ? "Actif" : "Inactif"}
                </span>
              </td>
              <td className="px-6 py-4 text-sm font-medium">
                <button className="text-brand-vert hover:text-brand-vertDark mr-3">
                  ✏️ Modifier
                </button>
                <button className="text-red-600 hover:text-red-800">
                  🗑️ Désactiver
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default UserTable