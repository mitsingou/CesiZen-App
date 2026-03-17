import Header from "../components/shared/Header"
import Footer from "../components/shared/Footer"
import ProfileCard from "../components/user/ProfileCard"
import ProfileForm from "../components/user/ProfileForm"

function ProfilePage() {
  return (
    <>
      <Header />
      <div className="min-h-[calc(100vh-80px)] bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <ProfileCard />
          <ProfileForm />
        </div>
      </div>
      <Footer />
    </>
  )
}

export default ProfilePage
