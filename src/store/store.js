import { configureStore } from '@reduxjs/toolkit'
import ticketsReducer from './slices/ticketsSlice'
import uiReducer      from './slices/uiSlice'
import aiReducer      from './slices/aiSlice'
import userReducer    from './slices/userSlice'

export const store = configureStore({
  reducer: {
    tickets: ticketsReducer,
    ui:      uiReducer,
    ai:      aiReducer,
    user:    userReducer,
  },
})
