import type { Article, FiltresArticles, MenuItem } from "../types/information"

// Données de test (remplacées par vraies API plus tard)
const articlesTest: Article[] = [
  {
    id: "1",
    titre: "Qu'est-ce que le stress ?",
    contenu: "Le stress est une réaction... (long texte)",
    categorie: "stress",
    dateCreation: "2026-01-10",
    dateMaj: "2026-03-01",
    statut: "publie",
    auteur: "Admin Cesi"
  },
  {
    id: "2",
    titre: "Respiration cohérence cardiaque",
    contenu: "Exercice 4-7-8...",
    categorie: "respiration",
    dateCreation: "2026-01-15",
    dateMaj: "2026-03-01",
    statut: "publie",
    auteur: "Admin Cesi"
  }
  // ... 10+ articles pour pagination
]

// Récupère les articles avec filtres + pagination (R4)
export function getArticles(filtres: FiltresArticles): { articles: Article[], total: number } {
  
  // Simulation filtre (débutant : if simple)
  let resultats = articlesTest.filter(article => {
    if (filtres.categorie && article.categorie !== filtres.categorie) {
      return false
    }
    if (filtres.recherche && !article.titre.toLowerCase().includes(filtres.recherche.toLowerCase())) {
      return false
    }
    if (article.statut !== "publie") {
      return false  // seulement les publiés côté public
    }
    return true
  })

  // Pagination simple (R4)
  const debut = (filtres.page - 1) * filtres.limit
  const fin = debut + filtres.limit
  const articlesPage = resultats.slice(debut, fin)

  return {
    articles: articlesPage,
    total: resultats.length
  }
}

// Menu fixe (R1 arborescence)
export function getMenu(): MenuItem[] {
  return [
    { id: "1", titre: "Accueil", lien: "/" },
    { 
      id: "2", 
      titre: "Gestion du stress", 
      sousMenu: [
        { id: "21", titre: "Définition", lien: "/stress/definition" },
        { id: "22", titre: "Solutions", lien: "/stress/solutions" }
      ]
    },
    { id: "3", titre: "Respiration", lien: "/respiration" }
  ]
}
