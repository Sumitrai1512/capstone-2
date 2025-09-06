import React, { createContext, useState } from "react";
import { useNavigate } from 'react-router-dom'
export const userContext = createContext();

export const UserProvider = ({ children }) => {
    const [buttonStatus, setButtonStatus] = useState("loginSignup");
    const [serverError, setServerError] = useState("")
    const [suggestions, setSuggestions] = useState([])
    const [loading, setLoading] = useState(false)

    const navigate = useNavigate()



    function handleLogin() {
        setButtonStatus("signup")
        navigate('/loginform')

    }

    function handleSignup() {
        setButtonStatus("login")
        navigate('/signup')
    }

    function handleLogout() {
        // remove the session (token) and navigate to the login page
        setButtonStatus("loginSignup");
        console.log("Logout")
        navigate('/')
    }


    return (
        <userContext.Provider value={{ handleLogin, handleSignup, handleLogout, buttonStatus, setButtonStatus, setServerError, setLoading, suggestions, setSuggestions }}>
            {children}
        </userContext.Provider>
    )
}