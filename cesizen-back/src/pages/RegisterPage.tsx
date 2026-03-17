import Header from "../components/shared/Header"
import Footer from "../components/shared/Footer"
import RegisterForm from "../components/auth/RegisterForm"

const RegisterPage = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 flex items-center justify-center bg-gray-50 py-12 px-4">
        <RegisterForm />
      </main>
      <Footer />
    </div>
  )
}

export default RegisterPage
