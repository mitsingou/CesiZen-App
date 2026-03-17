import { useState } from "react"
import { getArticles } from "../../services/infoService"
import type { FiltresArticles, Article } from "../../types/information"

interface ListeArticlesProps {
  categorie?: string
}

function ListeArticles({ categorie }: ListeArticlesProps) {
  const [filtres, setFiltres] = useState<FiltresArticles>({
    page: 1,
    limit: 10,
    categorie
  })
  const [recherche, setRecherche] = useState("")

  const { articles, total } = getArticles(filtres)
  const totalPages = Math.ceil(total / filtres.limit)

  // Change page (R4)
  const updatePage = (nouvellePage: number) => {
    setFiltres({ ...filtres, page: nouvellePage })
  }

  // Recherche (R4)
  const handleRecherche = (e: React.ChangeEvent<HTMLInputElement>) => {
    setRecherche(e.target.value)
    setFiltres({ ...filtres, page: 1, recherche: e.target.value })
  }

  return (
    <div className="space-y-6">
      
      {/* Barre recherche R4 */}
      <div>
        <input
          type="text"
          placeholder="🔍 Rechercher un article..."
          value={recherche}
          onChange={handleRecherche}
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-vert focus:border-transparent"
        />
      </div>

      {/* Liste articles */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map((article: Article) => (
          <article key={article.id} className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow p-6">
            <span className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800 mb-3">
              {article.categories[0]}
            </span>
            
            <h3 className="text-xl font-bold text-gray-800 mb-3 line-clamp-2">
              {article.titre}
            </h3>
            
            <p className="text-gray-600 text-sm mb-4 line-clamp-3">
              {article.contenu.substring(0, 120)}...
            </p>
            
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span>Par {article.auteur}</span>
              <span>{new Date(article.dateMaj).toLocaleDateString()}</span>
            </div>
          </article>
        ))}
      </div>

      {/* Pagination R4 */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <button
            onClick={() => updatePage(filtres.page - 1)}
            disabled={filtres.page === 1}
            className="px-4 py-2 border rounded-lg disabled:opacity-50 hover:bg-gray-50"
          >
            ← Précédent
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => updatePage(page)}
              className={`px-3 py-2 rounded-lg font-medium ${
                filtres.page === page ? "bg-brand-vert text-white" : "border hover:bg-gray-50"
              }`}
            >
              {page}
            </button>
          ))}   

            <button
            onClick={() => updatePage(filtres.page + 1)}
            disabled={filtres.page === totalPages}
            className="px-4 py-2 border rounded-lg disabled:opacity-50 hover:bg-gray-50"
            >
            Suivant →
            </button>
        </div>
        )}
    </div>
    )
}

export default ListeArticles
