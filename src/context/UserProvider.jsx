import React, { createContext, useState } from "react";
import { useNavigate } from 'react-router-dom'
import { userLogout } from "../api/userLogout";
export const userContext = createContext();

export const UserProvider = ({ children }) => {
    const [buttonStatus, setButtonStatus] = useState("loginSignup");
    const [serverError, setServerError] = useState("")
    const [suggestions, setSuggestions] = useState([])
    const [loading, setLoading] = useState(false)
    const [user, setUser] = useState(null)
    const [errorMessage, setErrorMessage] = useState(null);


    const navigate = useNavigate()



    function handleLogin() {
        setButtonStatus("signup")
        setSuggestions([])
        navigate('/loginform')

    }

    function handleSignup() {
        setButtonStatus("login")
        navigate('/signup')
    }

    function handleLogout() {
        // remove the session (token) and navigate to the login page
        userLogout(navigate, setButtonStatus)
    }


    return (
        <userContext.Provider value={{ handleLogin, handleSignup, handleLogout, buttonStatus, setButtonStatus, serverError, setServerError, setLoading, suggestions, setSuggestions, user, setUser, errorMessage, setErrorMessage }}>
            {children}
        </userContext.Provider>
    )
}