import { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { userContext } from "../context/UserProvider";
import { set } from "react-hook-form";

const LOGOUT_URL = "http://localhost:8080/api/auth/logout";

export default function useIdleLogout(timeout = 5000) {
    const navigate = useNavigate();
    const { setButtonStatus } = useContext(userContext)
    useEffect(() => {
        let timer;

        const resetTimer = () => {
            clearTimeout(timer);
            timer = setTimeout(logout, timeout)
        }

        const logout = () => {
            //  send logout request to backend
            // await axios.post(LOGOUT_URL, {
            //   refreshToken,
            // });

            // clear auth data
            localStorage.removeItem("accessToken")
            localStorage.removeItem("refreshToken")
            sessionStorage.removeItem("accessToken");
            sessionStorage.removeItem("refreshToken");

            alert("You were logged out due to inactivity")
            setButtonStatus("signup");
            navigate("/loginform")
        }

        // Event that reset timer
        const events = ["mousemove", "keydown", "click", "scroll"]

        events.forEach((event) => {
            window.addEventListener(event, resetTimer)
        })

        resetTimer(); // start timer immediately


        return () => {
            clearTimeout(timer);
            events.forEach((event) => {
                window.removeEventListener(event, resetTimer);
            })
        }
    }, [navigate, timeout])
}