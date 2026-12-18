
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { FaComments, FaSearch, FaSignOutAlt } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { serverUrl } from '../App'
import { toast } from 'react-toastify'
import {
  setOtherUserData,
  setSelectedUser,
  setUserData
} from '../redux/userSlice'

function SideBar() {

  const {
    userData,
    otherUserData,
    selectedUser,
    onlineUser
  } = useSelector(state => state.user)

  const [search, setSearch] = useState("")

  const navigate = useNavigate()
  const dispatch = useDispatch()

  // Logout Function
  const handleLogout = async () => {
    try {
      const result = await axios.get(
        `${serverUrl}/api/auth/logout`,
        { withCredentials: true }
      )

      toast.success(result.data?.message)

      dispatch(setUserData(null))
      dispatch(setOtherUserData(null))
      dispatch(setSelectedUser(null))

      navigate("/signIn")

    } catch (error) {
      console.log(error)
      toast.error(error.response?.data?.message || "Logout failed")
    }
  }

  return (
    <div className="w-full sm:w-[300px] h-screen bg-gray-900 text-white p-5 flex flex-col overflow-hidden">

      {/* Header */}
      <div className="flex items-center justify-between mb-8">

        <h1 className="text-3xl font-bold text-blue-400 flex items-center gap-2">
          <FaComments />
          chatly
        </h1>

        <button
          onClick={handleLogout}
          title="Logout"
          className="bg-red-500 hover:bg-red-600 p-3 rounded-full transition-all"
        >
          <FaSignOutAlt size={20} />
        </button>

      </div>

      {/* Profile */}
      <div className="flex items-center gap-3 bg-gray-800 p-3 rounded-xl">

        <img
          src={userData?.image || "https://cdn-icons-png.flaticon.com/512/149/149071.png"}
          alt="Profile"
          onClick={() => navigate("/profile")}
          className="w-12 h-12 rounded-full object-cover border-2 border-blue-400 cursor-pointer"
        />

        <div>
          <h1 className="text-lg font-semibold">
            Hii, {userData?.name}
          </h1>

          <p className="text-xs text-gray-400">
            Welcome back!
          </p>
        </div>

      </div>

      {/* Search */}
      <div className="mt-6 mb-4 relative">

        <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

        <input
          type="search"
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-gray-800 border border-gray-700 rounded-xl py-3 pl-10 pr-3 text-white outline-none focus:border-blue-400 placeholder-gray-400"
        />

      </div>

      {/* User List */}
      <div className="flex-1 overflow-y-auto space-y-3">

        {otherUserData?.filter((user) =>
          user.name?.toLowerCase().includes(search.toLowerCase())
        ).map((user) => {

          const isOnline = onlineUser?.includes(user._id)

          return (

            <div
              key={user._id}
              onClick={() => dispatch(setSelectedUser(user))}
              className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all
                ${selectedUser?._id === user._id
                  ? 'bg-blue-600'
                  : 'bg-gray-800 hover:bg-gray-700'
                }`}
            >

              {/* Profile Image */}
              <div className="relative">

                <img
                  src={user?.image || "https://cdn-icons-png.flaticon.com/512/149/149071.png"}
                  alt="Profile"
                  className="w-12 h-12 rounded-full object-cover border-2 border-blue-400"
                />

                {/* Online Green Dot */}
                {isOnline && (
                  <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-gray-800 rounded-full"></span>
                )}

              </div>

              {/* User Name */}
              <div className="flex-1">
                <h1 className="text-lg font-semibold">
                  {user.name}
                </h1>

                <p className={`text-xs ${isOnline ? 'text-green-400' : 'text-gray-400'}`}>
                  {isOnline ? 'Online' : 'Offline'}
                </p>
              </div>

            </div>

          )
        })}

      </div>

    </div>
  )
}

export default SideBar
