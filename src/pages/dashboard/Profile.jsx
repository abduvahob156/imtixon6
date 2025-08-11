import { useEffect, useState } from "react"
import DashboardItem from "../../modules/DashboardItem"
import { useNavigate } from "react-router-dom"
import { useCookies } from "react-cookie"

const Profile = () => {
  const [user, setUser] = useState(null)
  const navigate = useNavigate()
  const [, , removeCookie] = useCookies(["token"])

  useEffect(() => {
    const storedUser = localStorage.getItem("user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
  }, [])

  const handleSignOut = () => {
    if (window.confirm("Do you want to leave?")) {
      removeCookie("token")
      navigate("/login", { replace: true })
    }
  }

  return (
    <div>
      <DashboardItem type={"text"} name={"search-input"} placeholder={"Type here..."} text={"Profile"} item={"Profile"} />

      {user ? (
  <div className="p-6">
    <div className="rounded-[20px] text-center mx-auto shadow-lg shadow-purple-900/50 p-6 max-w-[500px] bg-[#0e1745]">
      <h2 className="text-purple-300 font-bold text-[20px] tracking-wide">{user.name}</h2>
      <p className="text-gray-300 font-normal text-[16px] mt-2">Email: <span className="text-purple-200">{user.email}</span></p>
      <p className="text-gray-400 font-normal text-[14px] mt-1">Password: <span className="text-purple-200">{user.password}</span></p>
      <button onClick={handleSignOut} className="cursor-pointer text-white text-[14px] bg-gradient-to-r from-red-500 via-red-600 to-red-700 py-[6px] px-[18px] rounded-[12px] mt-5 shadow-lg shadow-red-900/50 hover:brightness-110 transition-all duration-200">Log Out</button>
    </div>
  </div>
) : (
  <p className="text-center text-gray-300 text-[16px]">
    User information not found
  </p>
)}

    </div>
  )
}

export default Profile
