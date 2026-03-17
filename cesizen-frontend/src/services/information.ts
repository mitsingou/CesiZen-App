import type { Article, MenuItem } from "../types/information"

const ARTICLES: Article[] = [
  { id: "1", titre: "Définition du stress", contenu: "Le stress est une réaction naturelle...", categories: ["stress"], dateCreation: new Date("2026-01-01"), dateMaj: new Date("2026-03-01"), statut: "publie", auteur: "Admin" },
  { id: "2", titre: "Respiration 4-7-8", contenu: "Inspirez 4 secondes, retenez 7 secondes...", categories: ["respiration"], dateCreation: new Date("2026-01-02"), dateMaj: new Date("2026-03-01"), statut: "publie", auteur: "Admin" },
  { id: "3", titre: "Prévenir le burnout", contenu: "Le burnout se manifeste par...", categories: ["stress"], dateCreation: new Date("2026-01-03"), dateMaj: new Date("2026-03-01"), statut: "publie", auteur: "Admin" },
  { id: "4", titre: "Cohérence cardiaque", contenu: "Exercice de 5 minutes par jour...", categories: ["respiration"], dateCreation: new Date("2026-01-04"), dateMaj: new Date("2026-03-01"), statut: "publie", auteur: "Admin" },
  { id: "5", titre: "Gestion anxiété", contenu: "Techniques pour réduire l'anxiété...", categories: ["stress"], dateCreation: new Date("2026-01-05"), dateMaj: new Date("2026-03-01"), statut: "publie", auteur: "Admin" },
  { id: "6", titre: "Sommeil et stress", contenu: "Le manque de sommeil aggrave le stress...", categories: ["stress"], dateCreation: new Date("2026-01-06"), dateMaj: new Date("2026-03-01"), statut: "publie", auteur: "Admin" },
  { id: "7", titre: "Méditation pleine conscience", contenu: "La mindfulness réduit le stress de 40%...", categories: ["relaxation"], dateCreation: new Date("2026-01-07"), dateMaj: new Date("2026-03-01"), statut: "publie", auteur: "Admin" },
  { id: "8", titre: "Sport anti-stress", contenu: "30 minutes de marche par jour...", categories: ["relaxation"], dateCreation: new Date("2026-01-08"), dateMaj: new Date("2026-03-01"), statut: "publie", auteur: "Admin" },
  { id: "9", titre: "Alimentation équilibrée", contenu: "Une bonne alimentation réduit le cortisol...", categories: ["prevention"], dateCreation: new Date("2026-01-09"), dateMaj: new Date("2026-03-01"), statut: "publie", auteur: "Admin" },
  { id: "10", titre: "Relations sociales", contenu: "Le soutien social est protecteur...", categories: ["prevention"], dateCreation: new Date("2026-01-10"), dateMaj: new Date("2026-03-01"), statut: "publie", auteur: "Admin" },
  { id: "11", titre: "Gestion du temps", contenu: "Planifier pour réduire le stress...", categories: ["prevention"], dateCreation: new Date("2026-01-11"), dateMaj: new Date("2026-03-01"), statut: "publie", auteur: "Admin" },
  { id: "12", titre: "Article brouillon", contenu: "Contenu en cours de rédaction...", categories: ["stress"], dateCreation: new Date("2026-01-12"), dateMaj: new Date("2026-03-01"), statut: "brouillon", auteur: "Admin" }
]

export function getMenu(): MenuItem[] {
  return [
    { id: "1", titre: "Accueil", lien: "/" },
    {
      id: "2",
      titre: "Gestion du stress",
      sousMenu: [
        { id: "21", titre: "Définition", lien: "/articles/stress" },
        { id: "22", titre: "Prévention", lien: "/articles/prevention" }
      ]
    },
    { id: "3", titre: "Respiration", lien: "/articles/respiration" },
    { id: "4", titre: "Relaxation", lien: "/articles/relaxation" }
  ]
}

export function getArticles(page: number, limit: number): { articles: Article[], total: number } {
  const publies = ARTICLES.filter(a => a.statut === "publie")
  const debut = (page - 1) * limit
  const fin = debut + limit
  return { articles: publies.slice(debut, fin), total: publies.length }
}

export function getArticleById(id: string): Article | undefined {
  return ARTICLES.find(a => a.id === id)
}
