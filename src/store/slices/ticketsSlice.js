import { createSlice } from '@reduxjs/toolkit'
import { tickets as initialTickets } from '../../data/mockData'

const ticketsSlice = createSlice({
  name: 'tickets',
  initialState: {
    list:            initialTickets,
    selectedTicket:  null,
    filters: {
      status:   'All',
      priority: 'All',
      search:   '',
    },
    currentPage:  1,
    itemsPerPage: 8,
    loading:      false,
  },
  reducers: {
    setSelectedTicket(state, action) {
      state.selectedTicket = state.list.find(t => t.id === action.payload) || null
    },
    clearSelectedTicket(state) {
      state.selectedTicket = null
    },
    setFilter(state, action) {
      const { key, value } = action.payload
      state.filters[key] = value
      state.currentPage = 1
    },
    setPage(state, action) {
      state.currentPage = action.payload
    },
    addTicket(state, action) {
      state.list.unshift(action.payload)
    },
    updateTicket(state, action) {
      const idx = state.list.findIndex(t => t.id === action.payload.id)
      if (idx !== -1) state.list[idx] = action.payload
      if (state.selectedTicket?.id === action.payload.id) {
        state.selectedTicket = action.payload
      }
    },
    addComment(state, action) {
      const { ticketId, comment } = action.payload
      const ticket = state.list.find(t => t.id === ticketId)
      if (ticket) ticket.comments.push(comment)
      if (state.selectedTicket?.id === ticketId) {
        state.selectedTicket.comments.push(comment)
      }
    },
    setLoading(state, action) {
      state.loading = action.payload
    },
  },
})

export const {
  setSelectedTicket,
  clearSelectedTicket,
  setFilter,
  setPage,
  addTicket,
  updateTicket,
  addComment,
  setLoading,
} = ticketsSlice.actions

export default ticketsSlice.reducer
