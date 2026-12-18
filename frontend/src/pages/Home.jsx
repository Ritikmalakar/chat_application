
import React from 'react'
import { useSelector } from 'react-redux'
import MessageBox from '../component/MessageBox'
import SideBar from '../component/SideBar'

function Home() {

  const { selectedUser } = useSelector(state => state.user)

  return (
    <div className="flex w-full h-screen overflow-hidden bg-gray-950">

      {/* Sidebar */}
      <div className={`w-full md:w-[300px] shrink-0 h-full
        ${selectedUser ? 'hidden md:block' : 'block'}`}>

        <SideBar />

      </div>

      {/* MessageBox */}
      <div className={`flex-1 min-w-0 h-full
        ${selectedUser ? 'block' : 'hidden md:block'}`}>

        <MessageBox />

      </div>

    </div>
  )
}

export default Home
