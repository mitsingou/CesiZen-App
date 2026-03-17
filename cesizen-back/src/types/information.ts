// Une page/article d'information
export interface Article {
  id: string                // "art-123"
  titre: string             // "Comment gérer le stress"
  contenu: string           // texte complet
  categorie: string         // "stress", "respiration"
  dateCreation: string      // "2026-01-15"
  dateMaj: string           // "2026-03-10"
  statut: "brouillon" | "publie" | "depublie"  // R6
  auteur: string            // nom admin qui l'a créé
}

// Un élément du menu (peut contenir des sous-menus)
export interface MenuItem {
  id: string
  titre: string             // "Gestion du stress"
  lien?: string             // "/stress" ou undefined si dossier
  sousMenu?: MenuItem[]     // R1 : arborescence
}

// Filtres pour la liste
export interface FiltresArticles {
  categorie?: string
  recherche?: string
  page: number              // R4 : pagination
  limit: number             // 10, 20, 50
}
