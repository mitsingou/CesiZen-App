import { useState } from "react"
import { useAuth } from "../../context/AuthContext"
import { useNavigate } from "react-router-dom"
import InputField from "../shared/InputField"
import Button from "../shared/Button"
import type { LoginFormData } from "../../types/user"
import { login } from "../../services/authService"

function LoginForm() {
  const [formData, setFormData] = useState<LoginFormData>({ email: "", motDePasse: "" })
  const [erreurs, setErreurs] = useState({ email: "", motDePasse: "" })
  const [chargement, setChargement] = useState(false)

  const { login: connectUser } = useAuth()
  const navigate = useNavigate()

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  function valider(): boolean {
    const nouvErreurs = { email: "", motDePasse: "" }
    let valide = true

    if (!formData.email.includes("@")) {
      nouvErreurs.email = "Email invalide"
      valide = false
    }
    if (formData.motDePasse.length < 8) {
      nouvErreurs.motDePasse = "Mot de passe trop court"
      valide = false
    }

    setErreurs(nouvErreurs)
    return valide
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setChargement(true)

    if (!valider()) {
      setChargement(false)
      return
    }

    try {
      // Appel réel vers ton backend
      const { user, token } = await login(formData)

      // Connexion via le contexte (Header se mettra à jour automatiquement)
      connectUser(user, token)

      // Redirection vers le profil
      navigate("/profil")

    } catch (error: any) {
      setErreurs({ email: "", motDePasse: error.message })
    } finally {
      setChargement(false)
    }
  }

  return (
    <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
      <h2 className="text-xl font-bold text-gray-800 mb-6">Connexion à CesiZen</h2>
        {/* BOUTON TEST UNIQUEMENT */}
<Button 
  texte="🔧 Connexion Test (Admin)" 
  onClick={() => {
    connectUser({
        id: "1",
        nom: "Utilisateur 2",
        prenom: "Patrick",
        email: "admin@cesizen.com",
        role: "admin",
        consentement: true,
        actif: true,
        motDePasse: ""
    }, "token-fake-pour-tests")
    navigate("/profil")
  }}
/>

<Button 
  texte="🔧 Connexion Test (Utilisateur)" 
  onClick={() => {
    connectUser({
        id: "2",
        nom: "Utilisateur 1",
        prenom: "Claude",
        email: "utilisateur@cesizen.com",
        role: "utilisateur",
        actif: true,
        consentement: true,
        motDePasse: ""
    }, "token-fake-pour-tests")
    navigate("/profil")
  }}
/>

      <form onSubmit={handleSubmit}>
        <InputField
          label="Email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Entrez votre email"
          erreur={erreurs.email}
        />

        <InputField
          label="Mot de passe"
          type="password"
          name="motDePasse"
          value={formData.motDePasse}
          onChange={handleChange}
          placeholder="Entrez votre mot de passe"
          erreur={erreurs.motDePasse}
        />

        <Button 
          name="submit"
          texte={chargement ? "Connexion..." : "Se connecter"} 
          type="submit" 
          disabled={chargement}
        />
      </form>
    </div>
  )
}

export default LoginForm
