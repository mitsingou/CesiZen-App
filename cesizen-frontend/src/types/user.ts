
export interface User {
  nom: string;
  id: string; 
  prenom: string;
  email: string;
  dateNaissance: Date;
  photo?: string;  
  role: 'visiteur' | 'utilisateur' | 'admin';
  actif: boolean;
  consentement: boolean;
  preferences?: Record<string, any>;  
  créeLe: Date;
  misÀJourLe: Date;
}

export interface LoginFormData {
  email: string;
  motDePasse: string;
}


export interface RegisterFormData {
  nom: string;
  prenom: string;
  email: string;
  dateNaissance: Date;
  photo?: string; 
  motDePasse: string;
  preferences?: Record<string, any>;  
  confirmMotDePasse: string;
  consentement: boolean;
}