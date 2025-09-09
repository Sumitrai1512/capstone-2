import React, { useContext } from 'react'
import Button from '../common/Button'
import { userContext } from '../../context/UserProvider'
import ImageLogo from '../common/ImageLogo'

const NavBar = () => {
    const { handleLogin, handleSignup, handleLogout, buttonStatus } = useContext(userContext)

    return (
        <div className="fixed top-0 left-0 w-full flex items-center justify-between p-4 bg-gradient-to-r from-blue-300/60 via-purple-300/50 to-pink-300/60 backdrop-blur-md shadow-xl border-b border-white/10 z-50">
            <ImageLogo />
            <div className='flex items-center gap-3'>
                {buttonStatus === "loginSignup" ? (
                    <>
                        <Button title="Log In" onClick={handleLogin} />
                        <Button title="Sign Up" onClick={handleSignup} />
                    </>
                ) : buttonStatus === "login" ? (
                    <Button title="Log In" onClick={handleLogin} />
                ) : buttonStatus === "signup" ? (
                    <Button title="Sign Up" onClick={handleSignup} />
                ) : <Button title="Log Out" onClick={handleLogout} />
                }
            </div>
        </div>
    )
}

export default NavBar