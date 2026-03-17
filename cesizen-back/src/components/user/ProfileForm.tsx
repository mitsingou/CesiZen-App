import { useState, useEffect } from "react"
import { useAuth } from "../../context/AuthContext"
import InputField from "../shared/InputField"
import Button from "../shared/Button"

function ProfileForm() {
  const { user } = useAuth()
  
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    email: ""
  })
  const [ancienMotDePasse, setAncienMotDePasse] = useState("")
  const [nouveauMotDePasse, setNouveauMotDePasse] = useState("")
  const [chargement, setChargement] = useState(false)

  // Remplit le formulaire avec les données actuelles
  useEffect(() => {
    if (user) {
      setFormData({
        nom: user.nom,
        prenom: user.prenom,
        email: user.email
      })
    }
  }, [user])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setChargement(true)

    // TODO : appeler userService.updateProfile(formData)
    console.log("Mise à jour profil :", formData)
    console.log("Changement mot de passe :", nouveauMotDePasse)

    setChargement(false)
    alert("Profil mis à jour ! (simulation)")
  }

  if (!user) return null

  return (
    <div className="bg-white rounded-xl shadow-md p-8 mt-8 max-w-md mx-auto">
      <h3 className="text-xl font-bold text-gray-800 mb-6">
        Modifier mon profil
      </h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        
        <div className="grid grid-cols-2 gap-4">
          <InputField
            label="Nom"
            value={formData.nom}
            onChange={(e) => setFormData({...formData, nom: e.target.value})}
            name="nom"
          />
          <InputField
            label="Prénom"
            value={formData.prenom}
            onChange={(e) => setFormData({...formData, prenom: e.target.value})}
            name="prenom"
          />
        </div>

        <InputField
          label="Email"
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({...formData, email: e.target.value})}
          name="email"
        />

        <div className="border-t pt-6">
          <h4 className="text-lg font-semibold mb-4">Changer mot de passe</h4>
          
          <InputField
            label="Ancien mot de passe"
            type="password"
            value={ancienMotDePasse}
            onChange={(e) => setAncienMotDePasse(e.target.value)}
            name="ancienMotDePasse"
          />
          
          <InputField
            label="Nouveau mot de passe"
            type="password"
            value={nouveauMotDePasse}
            onChange={(e) => setNouveauMotDePasse(e.target.value)}
            name="nouveauMotDePasse"
          />
        </div>

        <Button 
          texte={chargement ? "Sauvegarde..." : "Mettre à jour"}
          type="submit"
          disabled={chargement}
        />
      </form>
    </div>
  )
}

export default ProfileForm
