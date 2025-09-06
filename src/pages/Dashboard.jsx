<<<<<<< HEAD
import React, { useContext } from "react"
import NavBar from "../components/layout/NavBar"
import UserDetails from "../components/common/UserDetails"
import { userContext } from "../context/UserProvider"
import useIdleLogout from "../hooks/useIdleLogout"

const Dashboard = () => {
    useIdleLogout(10000)
    const { user } = useContext(userContext)

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">
            <NavBar />
            
            <div className="pt-24 px-6">
                {/* Welcome Section */}
                <div className="text-center mb-8">
                    <h1 className="text-3xl md:text-4xl text-gray-800">
                        Hey, <span className="font-bold text-5xl md:text-6xl text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500">{user?.firstName}</span>!
                    </h1>
                </div>

                {/* User Information Card */}
                <div className="max-w-4xl mx-auto">
                    <div className="bg-white/80 backdrop-blur-md p-8 rounded-2xl shadow-lg border border-white/20">
                        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Your Profile Information</h2>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-4">
                                <div className="p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg">
                                    <label className="block text-sm font-semibold text-gray-600 mb-1">First Name</label>
                                    <p className="text-lg font-medium text-gray-800">{user?.firstName}</p>
                                </div>
                                
                                <div className="p-4 bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg">
                                    <label className="block text-sm font-semibold text-gray-600 mb-1">Last Name</label>
                                    <p className="text-lg font-medium text-gray-800">{user?.lastName}</p>
                                </div>
                                
                                <div className="p-4 bg-gradient-to-r from-pink-50 to-pink-100 rounded-lg">
                                    <label className="block text-sm font-semibold text-gray-600 mb-1">User ID</label>
                                    <p className="text-lg font-medium text-gray-800">{user?.userId}</p>
                                </div>
                            </div>
                            
                            <div className="space-y-4">
                                <div className="p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-lg">
                                    <label className="block text-sm font-semibold text-gray-600 mb-1">Email</label>
                                    <p className="text-lg font-medium text-gray-800">{user?.email}</p>
                                </div>
                                
                                <div className="p-4 bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-lg">
                                    <label className="block text-sm font-semibold text-gray-600 mb-1">Date of Birth</label>
                                    <p className="text-lg font-medium text-gray-800">{user?.dob}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* UserDetails Component */}
                <div className="mt-8">
                    <UserDetails />
                </div>
            </div>
        </div>
=======
import NavBar from "../components/layout/NavBar"
import useIdleLogout from "../hooks/useIdleLogout"


const Dashboard = () => {
useIdleLogout(50000)
    return (
        <NavBar />
>>>>>>> 49691c2 (CSS of login and signup form)
    )
}

export default Dashboard