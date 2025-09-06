<<<<<<< HEAD
import React from "react"
import NavBar from "../components/layout/NavBar"

const HomePage = () => {
    const teamMembers = [
        { name: "Sidhharth Choudary", role: "Backend Developer" },
        { name: "Shriraj Patil", role: "Backend Developer" },
        { name: "Soham Khochare", role: "Backend Developer" },
        { name: "Vikram Kumar", role: "Full Stack Developer" },
        { name: "Sumit Rai", role: "Full Stack Developer" }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">
            <NavBar />

            <div className="pt-24 px-6">
                {/* Welcome Section */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                        Welcome to{" "}
                        <span className="inline text-6xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500">
                            CORE
                        </span>{" "}
                        team's capstone!
                    </h2>
                </div>

                {/* Team Members Section */}
                <div className="max-w-6xl mx-auto">
                    <h3 className="text-3xl font-bold text-center text-gray-800 mb-12">
                        Team Members
                    </h3>

                    {/* Team Cards Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-16">
                        {teamMembers.map((member, index) => (
                            <div
                                key={index}
                                className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-white/20"
                                style={{
                                    boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
                                }}
                            >
                                <div className="text-center">
                                    <h4 className="text-xl font-bold text-gray-800 mb-2">
                                        {member.name}
                                    </h4>
                                    <p className="text-gray-600 font-medium">
                                        {member.role}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Developer Quote */}
                    <div className="text-center max-w-4xl mx-auto">
                        <div className="bg-white/80 backdrop-blur-md p-8 rounded-2xl shadow-lg border border-white/20">
                            <blockquote className="text-2xl md:text-3xl font-semibold text-gray-700 italic mb-4">
                                "Code is like humor. When you have to explain it, it's bad."
                            </blockquote>
                            <cite className="text-lg text-gray-500 font-medium">
                                — Cory House
                            </cite>
                        </div>
                    </div>
                </div>
            </div>

            {/* Custom Animations */}
            <style>{`
                @keyframes fade-in-up {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                @keyframes pulse-scale {
                    0%, 100% {
                        transform: scale(1);
                    }
                    50% {
                        transform: scale(1.05);
                    }
                }

                @keyframes gradient-shift {
                    0% {
                        background-position: 0% 50%;
                    }
                    50% {
                        background-position: 100% 50%;
                    }
                    100% {
                        background-position: 0% 50%;
                    }
                }

                @keyframes bounce-in {
                    0% {
                        transform: scale(0.3);
                        opacity: 0;
                    }
                    50% {
                        transform: scale(1.05);
                    }
                    70% {
                        transform: scale(0.9);
                    }
                    100% {
                        transform: scale(1);
                        opacity: 1;
                    }
                }

                .animate-fade-in-up {
                    animation: fade-in-up 0.8s ease-out;
                }

                .animate-pulse-scale {
                    animation: bounce-in 1s ease-out, pulse-scale 2s ease-in-out infinite 1s;
                    background-size: 200% 200%;
                }

                .animate-gradient-shift {
                    animation: bounce-in 1s ease-out, gradient-shift 3s ease-in-out infinite 1s;
                    background-size: 200% 200%;
                }

                .animate-bounce-in {
                    animation: bounce-in 1s ease-out;
                }
            `}</style>
        </div>
=======
import NavBar from "../components/layout/NavBar"


const HomePage = () => {
    
    return (
        
        <NavBar />
>>>>>>> 49691c2 (CSS of login and signup form)
    )
}

export default HomePage