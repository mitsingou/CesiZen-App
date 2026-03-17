import Header from "../../components/shared/Header"
import Footer from "../../components/shared/Footer"
import UserTable from "../../components/admin/UserTable"

function UsersPage() {
  return (
    <>
      <Header />
      <div className="min-h-[calc(100vh-160px)] bg-gray-50 py-8">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-3xl font-bold text-gray-800 mb-8">
            Gestion des utilisateurs
          </h1>
          <UserTable />
        </div>
      </div>
      <Footer />
    </>
  )
}

export default UsersPage
