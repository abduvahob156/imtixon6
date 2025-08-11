import { useEffect, useState } from 'react'
import { Heading, Text } from '../../components'
import DashboardItem from '../../modules/DashboardItem'
import { AddIcon, DeletIcon, EditIcon } from '../../assets/icons'
import TabelsProject from '../../modules/TabelsProject'

const Tables = () => {
  const [users, setUsers] = useState([])
  const [editUserId, setEditUserId] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [searchQuary, setSearchQuary] = useState("")
  const [newUser, setNewUser] = useState({
    img: "",
    name: "",
    surname: "",
    email: "",
    func: "Manager",
    role: "Organization",
    status: "Online",
    date: new Date().toLocaleDateString()
  })

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("users")) || []
    setUsers(saved)
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewUser(prev => ({ ...prev, [name]: value }));
  }
  // searchb part 
  const handleSearch = (e) => {
    setSearchQuary(e.target.value)
  }

  const filteredUsers = users.filter(user =>
    `${user.name} ${user.surname}`.toLowerCase().includes(searchQuary.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuary.toLowerCase()) ||
    user.func.toLowerCase().includes(searchQuary.toLowerCase()) ||
    user.role.toLowerCase().includes(searchQuary.toLowerCase()) ||
    user.status.toLowerCase().includes(searchQuary.toLowerCase())
  )

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setNewUser(prev => ({ ...prev, img: reader.result }));
      reader.readAsDataURL(file);
    }
  }


  // Add or Update
  const addOrUpdateUser = () => {
    if (!newUser.img || !newUser.name.trim() || !newUser.surname.trim()) {
      alert("Please enter complete information!")
      return
    }

    let updatedUsers
    if (editUserId) {
      updatedUsers = users.map(item =>
        item.id === editUserId ? { ...newUser, id: editUserId } : item
      )
      setEditUserId(null)
    } else {
      const userToAdd = {
        ...newUser,
        id: users.length ? users[users.length - 1].id + 1 : 1,
        date: new Date().toLocaleDateString()
      }
      updatedUsers = [...users, userToAdd]
    }

    setUsers(updatedUsers)
    localStorage.setItem("users", JSON.stringify(updatedUsers))
    setNewUser({
      img: "",
      name: "",
      surname: "",
      email: "",
      func: "Manager",
      role: "Organization",
      status: "Online",
      date: new Date().toLocaleDateString()
    })
    setIsModalOpen(false)
  }

  // Delete
  const deleteUser = (id) => {
    if (window.confirm("Do you want to delete?")) {
      const updated = users.filter(item => item.id !== id)
      setUsers(updated)
      localStorage.setItem("users", JSON.stringify(updated))
    }
  }

  // Edit
  const editUser = (id) => {
    const user = users.find(item => item.id === id)
    setNewUser(user)
    setEditUserId(id)
    setIsModalOpen(true)
  }

  // Toggle Status
  const toggleStatus = (id) => {
    const updated = users.map(item =>
      item.id === id ? { ...item, status: item.status === "Online" ? "Offline" : "Online" } : item
    )
    setUsers(updated)
    localStorage.setItem("users", JSON.stringify(updated))
  }

  return (
    <div className='containers'>
      <DashboardItem type={"text"} name={"search-input"} placeholder={"Type here..."} text={"Tables"} item={"Tables"} onChange={handleSearch} />
      <div className='pt-[20px] px-[10px]'>
        <div className='bgg rounded-[20px] p-[15px]'>
          <div className='flex justify-between items-center'>
            <Heading extraClass={"!text-[18px]"} tag={"h2"} title={"Authors Table"} />
            <button onClick={() => setIsModalOpen(true)} className='text-white cursor-pointer'><AddIcon /></button>
          </div>
          <div className="overflow-x-auto pt-5">
            <table className="min-w-full">
              <thead>
                <tr className="text-gray-400 text-[12px] border-b border-gray-700">
                  <th className="py-2 text-left">AUTHOR</th>
                  <th className="py-2 text-left">FUNCTION</th>
                  <th className="py-2 text-left">STATUS</th>
                  <th className="py-2 text-left">EMPLOYED</th>
                  <th className="py-2 text-left">ACTIONS</th>
                </tr>
              </thead>
              <tbody className="text-white">
                {filteredUsers.length > 0 ? (
                  filteredUsers.map(user => (
                    <tr key={user.id} className="border-b border-[#56577A]">
                      <td>
                        <div className='py-1 flex items-center gap-[5px]'>
                          <img className='object-cover rounded-[8px]' src={user.img} alt="img" width={30} height={30} />
                          <div>
                            <p className="font-normal text-[14px]">{user.name} {user.surname}</p>
                            <p className="text-[#A0AEC0] text-[12px]">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-1">
                        <p className='font-normal text-[14px]'>{user.func}</p>
                        <p className="text-[#A0AEC0] text-[14px]">{user.role}</p>
                      </td>
                      <td className="py-1">
                        <button onClick={() => toggleStatus(user.id)} className={`cursor-pointer rounded-[8px] text-[14px] px-[10px] font-medium transition-all duration-300 ease-in-out shadow-sm ${user.status === "Online" ? "bg-[#01B574] text-white border border-[#01B574] hover:shadow-md" : "bg-red-600 text-white border border-red-600 hover:bg-red-700 hover:border-red-700 hover:shadow-md"}`}>{user.status}</button>
                      </td>
                      <td className='font-normal text-[14px]'>{user.date}</td>
                      <td>
                        <div className='flex items-center gap-[20px]'>
                          <button onClick={() => editUser(user.id)} className='cursor-pointer'><EditIcon /></button>
                          <button onClick={() => deleteUser(user.id)} className='cursor-pointer'><DeletIcon /></button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className='py-3 text-white text-center'>No users</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Modal */}
          {isModalOpen && (
  <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center z-50 px-4">
    <div className="bg-[#1e293b] text-white p-6 rounded-2xl shadow-2xl w-full max-w-lg border border-gray-700">
      <form autoComplete="off" onChange={handleChange} className="flex flex-col gap-4">
        {/* Avatar Upload */}
        <div className="relative w-[100px] h-[100px] mx-auto rounded-full border-2 border-gray-600 overflow-hidden group">
          <input type="file" name="img" onChange={handleFileChange} className="absolute inset-0 opacity-0 cursor-pointer"/>
          {newUser.img ? (
            <img src={newUser.img} alt="avatar img" className="w-[100px] h-[100px] object-cover rounded-full"/>
          ) : (
            <div className="flex items-center justify-center w-full h-full bg-gray-700 text-sm text-gray-400">Upload</div>
          )}
        </div>

        {/* Inputs */}
        <input type="text" name="name" placeholder="Enter a name" value={newUser.name} className="bg-[#0f172a] border border-gray-600 rounded-xl px-4 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500 transition-all"/>
        <input type="text" name="surname" placeholder="Enter last name" value={newUser.surname} className="bg-[#0f172a] border border-gray-600 rounded-xl px-4 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500 transition-all"/>
        <input type="email" name="email" placeholder="Enter email" value={newUser.email} className="bg-[#0f172a] border border-gray-600 rounded-xl px-4 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500 transition-all"/>

        {/* Selects */}
        <select name="func" value={newUser.func} className="bg-[#0f172a] border border-gray-600 rounded-xl px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 transition-all">
          <option value="Manager">Manager</option>
          <option value="Programmer">Programmer</option>
          <option value="Executive">Executive</option>
          <option value="Designer">Designer</option>
        </select>

        <select name="role" value={newUser.role} className="bg-[#0f172a] border border-gray-600 rounded-xl px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 transition-all">
          <option value="Organization">Organization</option>
          <option value="Developer">Developer</option>
          <option value="Projects">Projects</option>
          <option value="UI/UX Design">UI/UX Design</option>
        </select>

        <select name="status" value={newUser.status} className="bg-[#0f172a] border border-gray-600 rounded-xl px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 transition-all">
          <option value="Online">Online</option>
          <option value="Offline">Offline</option>
        </select>

        {/* Buttons */}
        <div className="flex gap-3 justify-end mt-2">
          <button onClick={addOrUpdateUser} className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 px-5 py-2 rounded-xl font-semibold shadow-md transition-all duration-300"> {editUserId ? "Update" : "Add"}</button>
          <button onClick={() => setIsModalOpen(false)} className="bg-gradient-to-r from-gray-500 to-gray-700 hover:from-gray-600 hover:to-gray-800 px-5 py-2 rounded-xl font-semibold shadow-md transition-all duration-300">Shut down</button>
        </div>
      </form>
    </div>
  </div>
)}
        </div>
        <TabelsProject />
      </div>
      <div className="absolute bottom-0 right-0 w-[1100px] py-[20px] px-[20px] flex items-center justify-between">
        <Text title={"@ 2021, Made with ❤️ by Simmmple & Creative Tim for a better web"} />
        <div className="flex items-center gap-[30px]">
          <Text title={"Marketplace"} />
          <Text title={"Blog"} />
          <Text title={"License"} />
        </div>
      </div>
    </div>
  )
}

export default Tables
