import React, { useContext } from 'react'
import Button from '../common/Button'
import { userContext } from '../../context/UserProvider'
import ImageLogo from '../common/ImageLogo'

const NavBar = () => {
    const { handleLogin, handleSignup, handleLogout, buttonStatus } = useContext(userContext)


    return (
        <div className="fixed left-0 w-full flex items-center justify-between border p-4 bg-blue-500">
            <ImageLogo />
            <div className='flex items-center gap-2'>
                {buttonStatus === "loginSignup" ? (
                    <>
                        <Button title="Login" onClick={handleLogin} />
                        <Button title="Signup" onClick={handleSignup} />
                    </>
                ) : buttonStatus === "login" ? (
                    <Button title="Login" onClick={handleLogin} />
                ) : buttonStatus === "signup" ? (
                    <Button title="signup" onClick={handleSignup} />
                ) : <Button title="logout" onClick={handleLogout} />
                }
            </div>
        </div>
    )
}

export default NavBar