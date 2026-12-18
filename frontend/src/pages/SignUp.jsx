
import axios from 'axios';
import React from 'react'
import { useState } from 'react'
import { serverUrl } from '../App';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify'
import { useDispatch } from 'react-redux';
import { setUserData } from '../redux/userSlice';

function SignUp() {
  const navigate = useNavigate()
  const [userName, setUerName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false)
  const [loading, setLoading] = useState(false)
  const dispatch = useDispatch();
  const handleSign = async () => {
    setLoading(true)
    try {

      const result = await axios.post(`${serverUrl}/api/auth/signUp`, {
        userName, email, password
      }, { withCredentials: true })

      console.log(result.data)
      dispatch(setUserData(result.data.user))
      toast.success("Account Created Successfully!")
      navigate("/")
      setLoading(false)
    } catch (error) {
      setLoading(false)
      console.log(error)

      toast.error(error.response?.data?.message || "Signup Failed")
    }
  }

  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-950 px-4'>

      <div className='w-full max-w-md bg-gray-900 p-8 rounded-2xl shadow-2xl border border-gray-800'>

        <h1 className='text-3xl font-bold text-center text-white mb-2'>
          Welcome to Chatly
        </h1>

        <p className='text-gray-400 text-center mb-8'>
          Create your account
        </p>

        <div className='space-y-5'>

          <input
            type='text'
            placeholder='Enter User Name'
            onChange={(e) => setUerName(e.target.value)}
            className='w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
          />

          <input
            type='email'
            placeholder='Enter Email'
            onChange={(e) => setEmail(e.target.value)}
            className='w-full p-3 rounded-lg bg-gray-800 border border-gray-700 text-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
          />

          <div className='relative'>

            <input
              type={`${show ? "text" : "password"}`}
              placeholder='Enter Password'
              onChange={(e) => setPassword(e.target.value)}
              className='w-full p-3 pr-20 rounded-lg bg-gray-800 border border-gray-700 text-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
            />

            <span
              onClick={() => setShow(prev => !prev)}
              className='absolute right-4 top-1/2 -translate-y-1/2 text-blue-400 cursor-pointer hover:text-blue-300'
            >
              {`${show ? "hidden" : " show"}`}
            </span>

          </div>

          <button
            onClick={handleSign}
            className='w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold p-3 rounded-lg transition duration-300 shadow-lg'
            disabled={loading}>
            {loading ? "Loading...." : "Register"}
          </button>

        </div>

        <p className='text-gray-400 text-center mt-6'>
          Already Login?
          <span
            onClick={() => navigate("/signIn")}
            className='text-blue-400 font-semibold ml-2 cursor-pointer hover:text-blue-300'
          >
            Login
          </span>
        </p>

      </div>

    </div>
  )
}

export default SignUp
