
import axios from 'axios'
import React, { useEffect } from 'react'
import { serverUrl } from '../App'
import { useDispatch, useSelector } from 'react-redux'
import { setMessages } from '../redux/messageSlice';

function GetMessage() {

  const dispatch = useDispatch();

  const { userData, selectedUser } = useSelector(state => state.user)

  const getMessages = async () => {
    try {
      const result = await axios.get(
        `${serverUrl}/api/message/getMessage/${selectedUser._id}`,
        { withCredentials: true }
      )

      console.log("Get Message Response:", result.data.newMessage)
      dispatch(setMessages(result.data))

    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    if (selectedUser?._id) {
      getMessages();
    }
  }, [selectedUser?._id, userData?._id])

  return null;
}

export default GetMessage
