
import React, { useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setSelectedUser } from '../redux/userSlice'
import { setMessages } from '../redux/messageSlice'
import { FaArrowLeft, FaSmile, FaPaperPlane, FaImage } from 'react-icons/fa'
import EmojiPicker from 'emoji-picker-react'
import SenderMessage from '../component/SenderMessage'
import ReceiverMessages from './ReceiverMessages'
import axios from 'axios'
import { serverUrl } from '../App'

function MessageBox() {

  const { selectedUser, userData, socket } = useSelector(state => state.user)
  const { messages } = useSelector(state => state.message)

  const dispatch = useDispatch()

  const [emoji, setEmoji] = useState(false)
  const [message, setMessage] = useState('')
  const [frontendImage, setFrontendImage] = useState(null)
  const [backendImage, setBackendImage] = useState(null)

  const image = useRef()
  useEffect(() => {

    if (!socket) return

    const handleNewMessage = (mes) => {
      dispatch(setMessages([...messages, mes]))
    }

    socket.on("newMessage", handleNewMessage)

    return () => {
      socket.off("newMessage", handleNewMessage)
    }

  }, [socket, messages, dispatch])
  const handleSendMessage = async () => {
    try {

      if (!message.trim() && !backendImage) {
        return
      }

      const formData = new FormData()

      formData.append("message", message)

      if (backendImage) {
        formData.append("image", backendImage)
      }

      const result = await axios.post(
        `${serverUrl}/api/message/sendMessage/${selectedUser._id}`,
        formData,
        { withCredentials: true }
      )

      console.log(result.data)

      dispatch(setMessages([...messages, result.data.newMessage]))

      setMessage('')
      setFrontendImage(null)
      setBackendImage(null)

      if (frontendImage) {
        URL.revokeObjectURL(frontendImage)
      }

      if (image.current) {
        image.current.value = ''
      }

    } catch (error) {
      console.log(error)
    }
  }

  // Image Upload
  const handleImage = (e) => {

    const file = e.target.files[0]

    if (file) {
      setBackendImage(file)
      setFrontendImage(URL.createObjectURL(file))
    }

  }

  return (
    <div className="w-full h-screen bg-gray-950 text-white flex flex-col">

      {selectedUser ? (

        <>

          {/* Header */}
          <div className="flex items-center gap-3 p-4 bg-gray-900 border-b border-gray-800">

            <button
              onClick={() => dispatch(setSelectedUser(null))}
              className="text-white hover:text-blue-400 p-2 rounded-full hover:bg-gray-800"
            >
              <FaArrowLeft size={20} />
            </button>

            <img
              src={selectedUser.image || "https://cdn-icons-png.flaticon.com/512/149/149071.png"}
              alt="Profile"
              className="w-12 h-12 rounded-full object-cover border-2 border-blue-400"
            />

            <h1 className="text-lg font-semibold">
              {selectedUser.name}
            </h1>

          </div>

          {/* Message Area */}
          <div className="flex-1 overflow-y-auto p-4">

            {messages?.map((mes) => {

              return mes.sender === userData?._id ? (

                <SenderMessage
                  key={mes._id}
                  image={mes.image}
                  message={mes.message}
                />

              ) : (

                <ReceiverMessages
                  key={mes._id}
                  image={mes.image}
                  message={mes.message}
                />

              )

            })}

          </div>

          {/* Bottom Input */}
          <div className="p-4 bg-gray-900 border-t border-gray-800">

            {/* Image Preview */}
            {frontendImage && (
              <div className="mb-3 relative w-fit">

                <img
                  src={frontendImage}
                  alt="Preview"
                  className="w-24 h-24 object-cover rounded-lg"
                />

                <button
                  onClick={() => {
                    URL.revokeObjectURL(frontendImage)
                    setFrontendImage(null)
                    setBackendImage(null)
                    image.current.value = ''
                  }}
                  className="absolute -top-2 -right-2 bg-red-500 rounded-full px-2"
                >
                  ×
                </button>

              </div>
            )}

            <div className="flex items-center gap-3">

              {/* Emoji */}
              <div className="relative">

                <FaSmile
                  onClick={() => setEmoji(prev => !prev)}
                  className="text-yellow-400 text-2xl cursor-pointer"
                />

                {emoji && (
                  <div className="absolute bottom-10 left-0 z-50">

                    <EmojiPicker
                      onEmojiClick={(emojiData) => {
                        setMessage(prev => prev + emojiData.emoji)
                        setEmoji(false)
                      }}
                    />

                  </div>
                )}

              </div>

              {/* Message Input */}
              <input
                type="text"
                placeholder="Enter message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    handleSendMessage()
                  }
                }}
                className="flex-1 bg-gray-800 text-white p-3 rounded-full outline-none"
              />

              {/* Image Upload */}
              <label
                onClick={() => image.current.click()}
                className="text-blue-400 text-2xl cursor-pointer hover:text-blue-500"
              >
                <FaImage />
              </label>

              <input
                type="file"
                accept="image/*"
                hidden
                ref={image}
                onChange={handleImage}
              />

              {/* Send Button */}
              <FaPaperPlane
                className="text-blue-500 text-2xl cursor-pointer hover:text-blue-400"
                onClick={handleSendMessage}
              />

            </div>

          </div>

        </>

      ) : (

        <div className="flex justify-center items-center h-full text-gray-400">
          Select a user to start chatting
        </div>

      )}

    </div>
  )
}

export default MessageBox
