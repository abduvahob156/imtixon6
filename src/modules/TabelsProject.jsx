import { useEffect, useState } from "react"
import { AddIconProject, ChekIcon, DeletIcon, EditIcon } from "../assets/icons"
import { Heading } from "../components"

const TabelsProject = () => {
    const [projects, setProjects] = useState([])
    const [editProjectId, setEditeProjectId] = useState(null)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [newProject, setNewProject] = useState({
        img: "",
        name: "",
        price: "",
        status: "Working",
        comp: "10%"
    })

    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem("projects")) || []
        setProjects(saved)
    }, [])

    const handleChange = (e) => {
        const { name, value } = e.target
        setNewProject(prev => ({ ...prev, [name]: value }))
    }

    const handleFileChange = (e) => {
        const file = e.target.files[0]
        if (file) {
            const reader = new FileReader()
            reader.onloadend = () => setNewProject(prev => ({ ...prev, img: reader.result }))
            reader.readAsDataURL(file)
        }
    }

    // Add project 
    const addOrUpdateProject = () => {
        if (!newProject.img || !newProject.name.trim()) {
            alert("Iltimos teliq malumot kiriting")
            return
        }

        let updateProjects
        if (editProjectId) {
            updateProjects = projects.map(item =>
                item.id === editProjectId ? { ...newProject, id: editProjectId } : item
            )
            setEditeProjectId(null)
        } else {
            const projectToAdd = {
                ...newProject,
                id: projects.length ? projects[projects.length - 1].id + 1 : 1
            }
            updateProjects = [...projects, projectToAdd]
        }

        setProjects(updateProjects)
        localStorage.setItem("projects", JSON.stringify(updateProjects))
        setNewProject({
            img: "",
            name: "",
            price: "",
            status: "Working",
            comp: "10%"
        })
        setIsModalOpen(false)
    }

    // delete part 
    const deleteProject = (id) => {
        if (window.confirm("Do you want to delete?")) {
            const updated = projects.filter(item => item.id !== id)
            setProjects(updated)
            localStorage.setItem("projects", JSON.stringify(updated))
        }
    }

    // update part 
    const editProject = (id) => {
        const project = projects.find(item => item.id === id)
        setNewProject(project)
        setEditeProjectId(id)
        setIsModalOpen(true)
    }

    return (
        <div className="pt-[24px]">
            <div className="bgg rounded-[20px] p-[15px]">
                <div className='flex justify-between items-center'>
                    <div>
                        <Heading extraClass={"!text-[18px]"} tag={"h2"} title={"Projects"} />
                        <div className="flex items-center gap-[4px]">
                            <ChekIcon />
                            <p className="text-[14px] text-[#A0AEC0] font-bold">30 done<span className="text-[14px] text-[#A0AEC0] font-bold"> this month</span> </p>
                        </div>
                    </div>
                    <button onClick={() => setIsModalOpen(true)} className='text-white cursor-pointer'><AddIconProject/></button>
                </div>
                <div className="overflow-x-auto pt-5">
                    <table className="min-w-full">
                        <thead>
                            <tr className="text-gray-400 text-[12px] border-b border-gray-700">
                                <th className="py-2 text-left">COMPANIES</th>
                                <th className="py-2 text-left">BUDGET</th>
                                <th className="py-2 text-left">STATUS</th>
                                <th className="py-2 text-left">COMPLETION</th>
                                <th className="py-2 text-left">ACTIONS</th>
                            </tr>
                        </thead>
                        <tbody>
                            {projects.length > 0 ? (
                                projects.map(project => (
                                    <tr key={project.id} className="border-b border-[#56577A]">
                                        <td>
                                            <div className="flex items-center gap-[10px]">
                                                <img className="py-2" src={project.img} alt="img" width={20} height={20} />
                                                <p className="text-[14px] text-[#FFFFFF]">{project.name}</p>
                                            </div>
                                        </td>
                                        <td className="py-2">
                                            <p className="text-[14px] font-bold text-[#FFFFFF]">{project.price}$</p>
                                        </td>
                                        <td>
                                            <p className="text-[14px] font-bold text-[#FFFFFF]">{project.status}</p>
                                        </td>
                                        <td>
                                            <div className="text-[14px] text-white font-bold w-[100px]">
                                                <span>{project.comp}</span>
                                                <div className="w-full h-[4px] bg-gray-400 rounded relative overflow-hidden mt-1">
                                                    <div
                                                        className={` h-[4px] bg-blue-500 absolute top-0 left-0 ${project.comp === "10%" ? "w-[10%]" : ""} ${project.comp === "25%" ? "w-[25%]" : ""} ${project.comp === "60%" ? "w-[60%]" : ""} ${project.comp === "100%" ? "w-full" : ""} `}
                                                    ></div>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <div className='flex text-white items-center gap-[20px]'>
                                                <button onClick={() => editProject(project.id)} className='cursor-pointer'><EditIcon /></button>
                                                <button onClick={() => deleteProject(project.id)} className='cursor-pointer'><DeletIcon /></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={5} className='py-3 text-white text-center'>No projects</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* modal  */}

                {isModalOpen && (
                  <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex justify-center items-center z-50">
                    <div className="bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460] p-6 rounded-2xl w-[500px] shadow-2xl shadow-black/60 border border-purple-700/40 transition-all duration-300">
                      <form autoComplete="off" onChange={handleChange} className="flex flex-col gap-4">
                        {/* Avatar upload */}
                        <div className="relative w-[110px] h-[110px] mx-auto rounded-full border-2 border-purple-500/50 shadow-lg shadow-purple-900/40 overflow-hidden group">              
                        <input type="file" name="img" onChange={handleFileChange} className="absolute inset-0 opacity-0 cursor-pointer"/>
                        {newProject.img ? (
                          <img src={newProject.img} alt="avatar img" className="w-full h-full object-cover rounded-full"/>
                        ) : (
                          <div className="w-full h-full bg-purple-900/20 flex items-center justify-center text-purple-400 font-medium">Upload</div>
                        )}
                        </div>
                    
                        {/* Inputs */}
                        <input type="text" name="name" placeholder="Enter a name" value={newProject.name} className="bg-[#0f172a] border border-purple-600/40 rounded-xl px-4 py-2 outline-none text-purple-100 placeholder-purple-400/50 focus:border-purple-400 transition-all duration-200"/>
                        <input type="number" name="price" placeholder="Enter a price" value={newProject.price} className="bg-[#0f172a] border border-purple-600/40 rounded-xl px-4 py-2 outline-none text-purple-100 placeholder-purple-400/50 focus:border-purple-400 transition-all duration-200"/>
                    
                        {/* Selects */}
                        <select name="status" value={newProject.status} className="bg-[#0f172a] border border-purple-600/40 rounded-xl px-4 py-2 text-purple-100 focus:border-purple-400">              
                            <option value="Working">Working</option>
                            <option value="Canceled">Canceled</option>
                            <option value="Done">Done</option>
                        </select>
                    
                        <select name="comp" value={newProject.comp} className="bg-[#0f172a] border border-purple-600/40 rounded-xl px-4 py-2 text-purple-100 focus:border-purple-400">              
                            <option value="10%">10%</option>
                            <option value="25%">25%</option>
                            <option value="60%">60%</option>
                            <option value="100%">100%</option>
                        </select>

                        {/* Buttons */}
                        <div className="flex gap-3 justify-end mt-2">
                          <button onClick={addOrUpdateProject} className="bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 text-white px-5 py-2 rounded-xl font-medium shadow-lg shadow-blue-900/40 hover:brightness-110 transition-all duration-200">{editProjectId ? "Update" : "Add"}</button>
                          <button onClick={() => setIsModalOpen(false)} className="bg-gradient-to-r from-gray-500 via-gray-600 to-gray-700 text-white px-5 py-2 rounded-xl font-medium shadow-lg shadow-gray-900/40 hover:brightness-110 transition-all duration-200">Shut down</button>
                        </div>
                      </form>
                    </div>
                  </div>
                )}
            </div>
        </div>
    )
}

export default TabelsProject
