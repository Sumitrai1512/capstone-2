import React, { createContext, useState } from "react";
import { useNavigate } from 'react-router-dom'
<<<<<<< HEAD
import { userLogout } from "../api/userLogout";
=======
>>>>>>> 49691c2 (CSS of login and signup form)
export const userContext = createContext();

export const UserProvider = ({ children }) => {
    const [buttonStatus, setButtonStatus] = useState("loginSignup");
    const [serverError, setServerError] = useState("")
    const [suggestions, setSuggestions] = useState([])
    const [loading, setLoading] = useState(false)
<<<<<<< HEAD
    const [user, setUser] = useState(null)
    const [errorMessage, setErrorMessage] = useState(null);

=======
>>>>>>> 49691c2 (CSS of login and signup form)

    const navigate = useNavigate()



    function handleLogin() {
        setButtonStatus("signup")
<<<<<<< HEAD
        setSuggestions([])
=======
>>>>>>> 49691c2 (CSS of login and signup form)
        navigate('/loginform')

    }

    function handleSignup() {
        setButtonStatus("login")
        navigate('/signup')
    }

    function handleLogout() {
        // remove the session (token) and navigate to the login page
<<<<<<< HEAD
        userLogout(navigate, setButtonStatus)
=======
        setButtonStatus("loginSignup");
        console.log("Logout")
        navigate('/')
>>>>>>> 49691c2 (CSS of login and signup form)
    }


    return (
<<<<<<< HEAD
        <userContext.Provider value={{ handleLogin, handleSignup, handleLogout, buttonStatus, setButtonStatus, serverError, setServerError, setLoading, suggestions, setSuggestions, user, setUser, errorMessage, setErrorMessage }}>
=======
        <userContext.Provider value={{ handleLogin, handleSignup, handleLogout, buttonStatus, setButtonStatus, setServerError, setLoading, suggestions, setSuggestions }}>
>>>>>>> 49691c2 (CSS of login and signup form)
            {children}
        </userContext.Provider>
    )
}