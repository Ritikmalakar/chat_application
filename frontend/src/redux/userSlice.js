import { createSlice } from "@reduxjs/toolkit";

const userslice = createSlice({
  name: "user",
  initialState: {
    userData: null,
    isLoading: true,
    otherUserData: null,
    selectedUser: null,
    socket: null,
    onlineUser: null
  },
  reducers: {
    setUserData: (state, action) => {
      state.userData = action.payload
      state.isLoading = false
    },
    setOtherUserData: (state, action) => {
      state.otherUserData = action.payload
    },
    setSelectedUser: (state, action) => {
      state.selectedUser = action.payload
    },
    setSocket: (state, action) => {
      state.socket = action.payload
    },
    setOnlineUser: (state, action) => {
      state.onlineUser = action.payload
    }
  }

})
export const { setUserData, setOtherUserData, setSelectedUser, setOnlineUser, setSocket } = userslice.actions
export default userslice.reducer