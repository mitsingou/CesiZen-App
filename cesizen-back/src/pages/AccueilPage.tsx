import Header from "../components/shared/Header"
import Footer from "../components/shared/Footer"
import { getMenu } from "../services/infoservice"
import { useState } from "react"

function AccueilPage() {
  const [filtres, setFiltres] = useState({ page: 1, limit: 10, categorie: "", recherche: "" })
  const menu = getMenu()
  // const { articles, total } = getArticles(filtres)  // à ajouter après

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-1 bg-gray-50 py-12 px-4">
        <div className="max-w-6xl mx-auto space-y-8">
          
          {/* Menu arborescent R1 */}
          <nav className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-2xl font-bold mb-4">Nos articles</h2>
            <ul className="space-y-2">
              {menu.map((item) => (
                <li key={item.id}>
                  <a href={item.lien} className="text-brand-vert hover:underline font-medium">
                    {item.titre}
                  </a>
                  {item.sousMenu && (
                    <ul className="ml-6 mt-2 space-y-1 text-sm">
                      {item.sousMenu.map((sous) => (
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

          {/* TODO : Liste articles + pagination */}

        </div>
      </main>
      
      <Footer />
    </div>
  )
}

export default AccueilPage
