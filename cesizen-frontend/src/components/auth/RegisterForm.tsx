import { useState } from "react"                          // ✅ useState seul
import { useNavigate } from "react-router-dom"
import InputField from "../shared/InputField"
import Button from "../shared/Button"
import type { RegisterFormData } from "../../types/user"    // ✅ Import du type de données du formulaire


function RegisterForm() {
  const [formData, setFormData] = useState<RegisterFormData>({
    nom: "", prenom: "", email: "", motDePasse: "", confirmMotDePasse: "", consentement: false, dateNaissance: new Date()
  })
  const [erreurs, setErreurs] = useState<Record<string, string>>({})
  const [chargement, setChargement] = useState(false)
  const navigate = useNavigate()

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }))
  }

  function valider(): boolean {
    const nouvErreurs: Record<string, string> = {}
    let valide = true

    if (formData.nom.length < 2) {
      nouvErreurs.nom = "Nom trop court"
      valide = false
    }
    if (formData.prenom.length < 2) {
      nouvErreurs.prenom = "Prénom trop court"
      valide = false
    }
    if (!formData.email.includes("@")) {
      nouvErreurs.email = "Email invalide"
      valide = false
    }
    if (formData.motDePasse.length < 8) {
      nouvErreurs.motDePasse = "8 caractères minimum"
      valide = false
    }
    if (formData.motDePasse !== formData.confirmMotDePasse) {
      nouvErreurs.confirmMotDePasse = "Les mots de passe ne correspondent pas"
      valide = false
    }
    if (!formData.consentement) {
      nouvErreurs.consentement = "RGPD obligatoire"
      valide = false
    }

    setErreurs(nouvErreurs)
    return valide
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!valider()) return

    setChargement(true)
    try {
      // TODO : await register(formData) quand backend prêt
      console.log("Inscription simulée :", formData)
      alert("Compte créé ! Vous pouvez maintenant vous connecter.")
      navigate("/login")
    } catch (error: any) {
      setErreurs({ general: error.message })
    } finally {
      setChargement(false)
    }
  }

  return (
    <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
      <h2 className="text-xl font-bold text-gray-800 mb-6">
        Créer un compte CesiZen
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        
        <div className="grid grid-cols-2 gap-4">
          <InputField
            label="Nom *"
            value={formData.nom}
            onChange={handleChange}
            name="nom"
            erreur={erreurs.nom}
          />
          <InputField
            label="Prénom *"
            value={formData.prenom}
            onChange={handleChange}
            name="prenom"
            erreur={erreurs.prenom}
          />
        </div>

        <InputField
          label="Email *"
          type="email"
          value={formData.email}
          onChange={handleChange}
          name="email"
          erreur={erreurs.email}
        />

        <InputField
          label="Mot de passe (8+ caractères) *"
          type="password"
          value={formData.motDePasse}
          onChange={handleChange}
          name="motDePasse"
          erreur={erreurs.motDePasse}
        />

        <InputField
          label="Confirmer le mot de passe *"
          type="password"
          value={formData.confirmMotDePasse}
          onChange={handleChange}
          name="confirmMotDePasse"
          erreur={erreurs.confirmMotDePasse}
        />

        <label className="flex items-center space-x-3 p-3 border rounded-lg bg-gray-50">
          <input
            type="checkbox"
            name="consentement"
            checked={formData.consentement}
            onChange={handleChange}
            className="w-4 h-4 text-brand-vert rounded focus:ring-brand-vert"
            required
          />
          <span className="text-sm text-gray-700">
            J'accepte la <span className="text-brand-vert font-medium">politique RGPD</span> *
          </span>
        </label>

        {erreurs.consentement && (
          <p className="text-red-500 text-xs">{erreurs.consentement}</p>
        )}

        {erreurs.general && (
          <p className="text-red-500 text-sm p-3 bg-red-50 rounded-lg">
            {erreurs.general}
          </p>
        )}

        <Button 
          texte={chargement ? "Création..." : "Créer mon compte"}
          type="submit" 
          disabled={chargement}
        />
      </form>
    </div>
  )
}

export default RegisterForm
