import { createSlice } from '@reduxjs/toolkit'
import { currentUser } from '../../data/mockData'

const userSlice = createSlice({
  name: 'user',
  initialState: {
    currentUser,
    isAuthenticated: true,
  },
  reducers: {
    setUser(state, action) {
      state.currentUser    = action.payload
      state.isAuthenticated = true
    },
    logout(state) {
      state.currentUser    = null
      state.isAuthenticated = false
    },
  },
})

export const { setUser, logout } = userSlice.actions
export default userSlice.reducer
