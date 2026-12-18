
import axios from 'axios';
import { useEffect } from 'react'
import { serverUrl } from '../App';
import { useDispatch, useSelector } from 'react-redux';
import { setOtherUserData, setUserData } from '../redux/userSlice';

function GetOtherUser() {
  const dispatch = useDispatch()


  useEffect(() => {
    const getData = async () => {
      try {
        const result = await axios.get(`${serverUrl}/api/user/getOthers`, {
          withCredentials: true
        })

        console.log(result.data)
        dispatch(setOtherUserData(result.data.user))
      } catch (error) {
        console.log(error)
        dispatch(setUserData(null))
      }
    }

    getData()
  }, [dispatch])

  return null
}

export default GetOtherUser
