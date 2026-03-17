export interface Article {
  id: string
  titre: string
  contenu: string
  categories: string[]
  dateCreation: Date
  dateMaj: Date
  statut: "brouillon" | "publie" | "depublie"
  auteur: string
}

export interface MenuItem {
  id: string
  titre: string
  lien?: string
  sousMenu?: MenuItem[]
}
