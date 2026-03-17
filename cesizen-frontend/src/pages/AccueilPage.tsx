import { useState } from "react"
import Header from "../components/shared/Header"
import Footer from "../components/shared/Footer"
import { getMenu, getArticles } from "../services/information"
import type { MenuItem } from "../types/information"

function AccueilPage() {
  const [page, setPage] = useState(1)
  const limit = 3
  const menu = getMenu()
  const { articles, total } = getArticles(page, limit)
  const totalPages = Math.ceil(total / limit)

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1 bg-gray-50 py-12 px-4">
        <div className="max-w-6xl mx-auto space-y-8">

          <nav className="bg-white p-6 rounded-xl shadow-md">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Articles santé mentale</h1>
            <ul className="space-y-3">
              {menu.map((item: MenuItem) => (
                <li key={item.id}>
                  <a href={item.lien} className="text-xl font-semibold text-brand-vert hover:underline">
                    {item.titre}
                  </a>
                  {item.sousMenu && (
                    <ul className="ml-6 mt-2 space-y-1">
                      {item.sousMenu.map((sous: MenuItem) => (
                        <li key={sous.id}>
                          <a href={sous.lien} className="text-gray-600 hover:text-brand-vert">
                            → {sous.titre}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <section className="bg-white p-6 rounded-xl shadow-md">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {articles.map(article => (
                <div key={article.id} className="border rounded-lg p-5 hover:shadow-md">
                  <h3 className="font-bold text-lg mb-2 text-gray-800">{article.titre}</h3>
                  <p className="text-xs text-brand-vert mb-2">{article.categories.join(", ")}</p>
                  <p className="text-gray-600 mb-4">{article.contenu}</p>
                  <a href={`/article/${article.id}`} className="text-brand-vert font-medium hover:underline">
                    Lire la suite →
                  </a>
                </div>
              ))}
            </div>

            <div className="flex justify-center gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`px-4 py-2 rounded-lg font-medium ${
                    p === page ? "bg-brand-vert text-white" : "bg-gray-200 hover:bg-gray-300"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  )
}

export default AccueilPage
