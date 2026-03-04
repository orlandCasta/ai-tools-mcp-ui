import { createSlice } from '@reduxjs/toolkit'

const aiSlice = createSlice({
  name: 'ai',
  initialState: {
    isProcessing: false,
    suggestion:   '',
    mode:         'improve',  // 'improve'|'technical'|'concise'|'acceptance'|'steps'
    sourceText:   '',
    modalTitle:   'AI Suggestion',
  },
  reducers: {
    startProcessing(state, action) {
      state.isProcessing = true
      state.suggestion   = ''
      state.mode         = action.payload.mode       || 'improve'
      state.sourceText   = action.payload.sourceText || ''
      state.modalTitle   = action.payload.modalTitle || 'AI Suggestion'
    },
    setProcessingResult(state, action) {
      state.isProcessing = false
      state.suggestion   = action.payload
    },
    clearAI(state) {
      state.isProcessing = false
      state.suggestion   = ''
      state.sourceText   = ''
    },
    editSuggestion(state, action) {
      state.suggestion = action.payload
    },
  },
})

export const {
  startProcessing,
  setProcessingResult,
  clearAI,
  editSuggestion,
} = aiSlice.actions

export default aiSlice.reducer
