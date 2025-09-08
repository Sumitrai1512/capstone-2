import React, { useContext } from 'react'
import { userContext } from '../../context/UserProvider';

const UserDetails = () => {
    const user = {
        firstName: "Sis",
        lastName: "Bakk",
        email: "sid@outw.com",
        dob: "2004-05-19",
        userId: "sidh9"
    };

    // const {user} = useContext(userContext)

    return (
        <div className="max-w-sm mx-auto mt-10 p-8 rounded-2xl shadow-2xl bg-white font-sans transition-all hover:scale-105 hover:shadow-blue-200">
            <div className="flex items-center mb-6">
                <img
                    src={`https://randomuser.me/api/portraits/men/75.jpg`}
                    alt="User Avatar"
                    className="w-20 h-20 rounded-full object-cover mr-6 border-4 border-blue-600 shadow-lg"
                />
                <div>
                    <h2 className="m-0 text-2xl font-bold text-blue-700 tracking-wide">{user.firstName} {user.lastName}</h2>
                    <p className="mt-1 text-gray-600 text-base font-medium">User ID: {user.userId}</p>
                </div>
            </div>
            <div className="border-t border-gray-200 pt-6">
                <p className="mb-3 text-gray-800 flex items-center">
                    <span className="inline-block mr-2 text-blue-600">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path d="M16 12a4 4 0 01-8 0m8 0a4 4 0 01-8 0m8 0V8a4 4 0 00-8 0v4m8 0v4a4 4 0 01-8 0v-4" />
                        </svg>
                    </span>
                    <strong className="mr-1">Email:</strong> {user.email}
                </p>
                <p className="mb-3 text-gray-800 flex items-center">
                    <span className="inline-block mr-2 text-green-600">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                        </svg>
                    </span>
                    <strong className="mr-1">Date of Birth:</strong> {user.dob}
                </p>
            </div>
        </div>
    );
}

export default UserDetails