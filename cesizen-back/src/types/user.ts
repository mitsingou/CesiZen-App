
export interface User {
  nom: string;
  id: string; 
  prenom: string;
  email: string;
  motDePasse: string;
  role: 'visiteur' | 'utilisateur' | 'admin';
  actif: boolean;
  consentement: boolean;
}

export interface LoginFormData {
  email: string;
  motDePasse: string;
}


export interface RegisterFormData {
  nom: string;
  prenom: string;
  email: string;
  motDePasse: string;
  confirmMotDePasse: string;
  consentement: boolean;
}