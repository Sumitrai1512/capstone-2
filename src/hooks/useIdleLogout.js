import { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { userContext } from "../context/UserProvider";
import { set } from "react-hook-form";

const LOGOUT_URL = "http://localhost:8080/api/auth/logout";
const REFRESH_URL = "http://localhost:8080/api/auth/refresh";

export default function useIdleLogout(idleTimeout = 5000, refreshInterval = 10 * 60 * 1000) {
    const navigate = useNavigate();
    const { setButtonStatus } = useContext(userContext)

    useEffect(() => {
        let idleTimer;
        let refreshTimer;

        // Reset Idle timer
        const resetIdleTimer = () => {
            clearTimeout(idleTimer);
            idleTimer = setTimeout(handleLogout, idleTimeout)
        }

        const handleLogout = async () => {
            //  send logout request to backend
            try {
                const refreshToken = localStorage.getItem("refreshToken") || sessionStorage.getItem("refreshToken")

                if(refreshToken) {
                    await axios.post(LOGOUT_URL, {
                      refreshToken,
                    });
                }
            } catch(err) {
                console.log("Logout request Failed", err)
            }

            // clear auth data
            localStorage.removeItem("accessToken")
            localStorage.removeItem("refreshToken")
            sessionStorage.removeItem("accessToken");
            sessionStorage.removeItem("refreshToken");

            alert("You were logged out due to inactivity")
            setButtonStatus("signup");
            navigate("/loginform")
        }


        // Refresh token if user is active
        const handleRefresh = async () => {
            try {
                const refreshToken = localStorage.getItem("refreshToken") || sessionStorage.getItem("refreshToken")

                if(!refreshToken) {
                    return;
                }

                const res = await axios.post(REFRESH_URL, {refreshToken})
                console.log("Token refreshed", res);

                if(res.status === 200) {
                    const {accessToken, refreshToken: newRefresh} = res.data 

                    // update tokens in storage
                    if(localStorage.getItem("refreshToken")) {
                        localStorage.setItem("accessToken", accessToken);
                        localStorage.setItem("refreshToken", newRefresh);
                    } else {
                        sessionStorage.setItem("accessToken", accessToken)
                        sessionStorage.setItem("refreshToken", newRefresh)
                    }


                }
            } catch(err) {
                handleLogout();
            }
        }

        // Event that reset timer
        const events = ["mousemove", "keydown", "click", "scroll"]

        events.forEach((event) => {
            window.addEventListener(event, resetTimer)
        })

        resetIdleTimer(); // start timer immediately
        refreshTimer = setInterval(handleRefresh, refreshInterval)

        return () => {
            clearTimeout(idleTimer);
            clearInterval(refreshTimer);
            events.forEach((event) => {
                window.removeEventListener(event, resetIdleTimer);
            })
        }
    }, [navigate, idleTimeout])
}