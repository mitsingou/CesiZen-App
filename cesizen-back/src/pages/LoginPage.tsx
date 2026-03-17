import Header from "../components/shared/Header"
import LoginForm from "../components/auth/LoginForm"
import Footer from "../components/shared/Footer"

function LoginPage() {
  return (
    <>
      <Header />
      <div className="pt-4 flex items-center justify-center bg-gray-50 min-h-[calc(100vh-80px)]">
        <LoginForm />
      </div>
      <Footer />
    </>
  )
}

export default LoginPage
