
import { Navigate, Route, Routes } from "react-router-dom"
import SignUp from "./pages/SignUp"
import SignIn from "./pages/SignIn"
import Home from "./pages/Home"
import GetCurrentUserData from "./hooks/GetCurrentUserData"
import { useDispatch, useSelector } from "react-redux"
import Profile from "./pages/Profile"
import GetOtherUser from "./hooks/GetOtherUser"
import GetMessage from "./hooks/GetMessage"
import { useEffect } from "react"
import { io } from 'socket.io-client'
import { setOnlineUser, setSocket } from "./redux/userSlice"

export const serverUrl = "https://chat-application-1-kf2w.onrender.com"

function App() {

  const { userData, isLoading } = useSelector(state => state.user)
  const dispatch = useDispatch()

  useEffect(() => {

    if (!userData?._id) return

    const socketIo = io(`${serverUrl}`, {
      query: {
        userId: userData._id
      }
    })

    dispatch(setSocket(socketIo))

    socketIo.on("getOnlineUsers", (users) => {
      console.log("Online Users:", users)
      dispatch(setOnlineUser(users))
    })

    return () => {
      socketIo.disconnect()
      dispatch(setSocket(null))
    }

  }, [userData?._id, dispatch])

  return (
    <>
      <GetCurrentUserData />

      {!isLoading && userData && (
        <>
          <GetOtherUser />
          <GetMessage />
        </>
      )}

      {isLoading ? (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
          <div className="w-12 h-12 border-4 border-gray-300 border-t-black rounded-full animate-spin"></div>
        </div>
      ) : (
        <Routes>

          <Route
            path="/signUp"
            element={!userData ? <SignUp /> : <Navigate to="/" />}
          />

          <Route
            path="/signIn"
            element={!userData ? <SignIn /> : <Navigate to="/" />}
          />

          <Route
            path="/profile"
            element={userData ? <Profile /> : <Navigate to="/signIn" />}
          />

          <Route
            path="/"
            element={userData ? <Home /> : <Navigate to="/signIn" />}
          />

        </Routes>
      )}
    </>
  )
}

export default App
