
import axios from 'axios';
import { useEffect } from 'react'
import { serverUrl } from '../App';
import { useDispatch } from 'react-redux';
import { setUserData } from '../redux/userSlice';

function GetCurrentUserData() {
  const dispatch = useDispatch()

  useEffect(() => {
    const getData = async () => {
      try {
        const result = await axios.get(`${serverUrl}/api/user/getAllUser`, {
          withCredentials: true
        })

        console.log(result.data)
        dispatch(setUserData(result.data.user))
      } catch (error) {
        console.log(error)
        dispatch(setUserData(null))
      }
    }

    getData()
  }, [dispatch])

  return null
}

export default GetCurrentUserData
