import { createSlice } from '@reduxjs/toolkit'

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    sidebarCollapsed: false,
    activeModal:      null,   // 'ai' | null
    notification:     null,   // { type: 'success'|'error'|'info', message: string }
  },
  reducers: {
    toggleSidebar(state) {
      state.sidebarCollapsed = !state.sidebarCollapsed
    },
    setSidebarCollapsed(state, action) {
      state.sidebarCollapsed = action.payload
    },
    openModal(state, action) {
      state.activeModal = action.payload
    },
    closeModal(state) {
      state.activeModal = null
    },
    showNotification(state, action) {
      state.notification = action.payload
    },
    clearNotification(state) {
      state.notification = null
    },
  },
})

export const {
  toggleSidebar,
  setSidebarCollapsed,
  openModal,
  closeModal,
  showNotification,
  clearNotification,
} = uiSlice.actions

export default uiSlice.reducer
