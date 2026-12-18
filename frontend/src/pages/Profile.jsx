
import axios from 'axios'
import React, { useRef, useState } from 'react'
import { FaUserCircle, FaCamera } from 'react-icons/fa'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { serverUrl } from '../App'
import { toast } from 'react-toastify'
import { setUserData } from '../redux/userSlice'

function Profile() {

  const { userData } = useSelector(state => state.user)
  const navigate = useNavigate()

  const [name, setName] = useState(userData?.name || '')
  const [frontendImage, setFrontendImage] = useState(userData?.image || "")
  const [backendImage, setBackendImage] = useState(null)
  const [save, setSave] = useState(false)
  const dispatch = useDispatch()
  const image = useRef()

  const handleImage = (e) => {
    const file = e.target.files[0]

    if (file) {
      setBackendImage(file)
      setFrontendImage(URL.createObjectURL(file))
    }
  }

  const handleSave = async () => {
    try {
      setSave(true)
      const formData = new FormData()

      formData.append('name', name)

      if (backendImage) {
        formData.append('image', backendImage)
      }

      const result = await axios.post(
        `${serverUrl}/api/user/editProfile`,
        formData,
        { withCredentials: true }
      )

      console.log(result.data)
      dispatch(setUserData(result.data.user))
      toast.success("Profile updated successfully!")
      navigate("/")
      setSave(false)

    } catch (error) {
      setSave(false)
      console.log(error)

      toast.error(error.response?.data?.message || "Profile update failed")
    }
  }

  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-100 px-4 py-10'>

      <div className='w-full max-w-md bg-white rounded-2xl shadow-lg p-8'>

        <span
          onClick={() => navigate("/")}
          className='cursor-pointer text-blue-600 font-medium'
        >
          ← Back
        </span>

        <h1 className='text-2xl font-bold text-center text-gray-800 mb-6'>
          My Profile
        </h1>

        <input
          type='file'
          accept='image/*'
          ref={image}
          hidden
          onChange={handleImage}
        />

        <div className='flex justify-center mb-6'>
          <div
            className='relative cursor-pointer'
            onClick={() => image.current.click()}
          >

            {frontendImage ? (
              <img
                src={frontendImage}
                alt='Profile'
                className='w-28 h-28 rounded-full object-cover border-4 border-gray-200'
              />
            ) : (
              <FaUserCircle className='text-8xl text-gray-400' />
            )}

            <div className='absolute bottom-0 right-0 bg-blue-600 text-white p-2 rounded-full'>
              <FaCamera />
            </div>

          </div>
        </div>

        <div className='space-y-4'>

          <input
            type='text'
            placeholder='Enter name'
            value={name}
            onChange={(e) => setName(e.target.value)}
            className='w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500'
          />

          <input
            type='text'
            readOnly
            value={userData?.userName || ''}
            className='w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-100 outline-none'
          />

          <input
            type='email'
            readOnly
            value={userData?.email || ''}
            className='w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-100 outline-none'
          />

          <button
            className='w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-all'
            onClick={handleSave}
          >
            {save ? "saving..." : "Save Profile"}
          </button>

        </div>
      </div>
    </div>
  )
}

export default Profile
