import type { LoginFormData, RegisterFormData, User } from "../types/user"

// L'URL de ton futur backend Node.js (à changer selon ton setup)
const API_BASE = "http://localhost:3000/api"

// Fonction pour se connecter
export async function login(credentials: LoginFormData): Promise<{ user: User, token: string }> {

  const response = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials)
  })

  if (!response.ok) {
    throw new Error("Email ou mot de passe incorrect")
  }

  const data = await response.json()
  return data  // { user: {...}, token: "jwt..." }
}

// Fonction pour s'inscrire
export async function register(userData: RegisterFormData): Promise<User> {

  const response = await fetch(`${API_BASE}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData)
  })

  if (!response.ok) {
    throw new Error("Erreur lors de l'inscription")
  }

  return await response.json()
}

// Fonction pour se déconnecter (juste côté front pour l'instant)
export function logout() {
  localStorage.removeItem("token")
}
