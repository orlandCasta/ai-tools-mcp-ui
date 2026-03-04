import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { X, RefreshCw, Sparkles, Check, Copy } from 'lucide-react'
import { clearAI, editSuggestion, startProcessing, setProcessingResult } from '../../store/slices/aiSlice'
import { closeModal } from '../../store/slices/uiSlice'
import { aiResponses } from '../../data/mockData'

export default function AIModal({ onAccept }) {
  const dispatch      = useDispatch()
  const { isProcessing, suggestion, mode, sourceText, modalTitle } = useSelector(s => s.ai)
  const activeModal   = useSelector(s => s.ui.activeModal)

  if (activeModal !== 'ai') return null

  function handleClose() {
    dispatch(closeModal())
    dispatch(clearAI())
  }

  function handleAccept() {
    if (onAccept) onAccept(suggestion)
    handleClose()
  }

  function handleRegenerate() {
    dispatch(startProcessing({ mode, sourceText, modalTitle }))
    setTimeout(() => {
      const fn = aiResponses[mode]
      dispatch(setProcessingResult(fn ? fn(sourceText) : suggestion))
    }, 1800)
  }

  function handleCopy() {
    navigator.clipboard.writeText(suggestion)
  }

  // Trap focus
  useEffect(() => {
    const prev = document.activeElement
    return () => prev?.focus()
  }, [])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* Panel */}
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col max-h-[80vh] animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-violet-500 flex items-center justify-center shadow-sm">
              <Sparkles size={15} className="text-white" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-slate-800">{modalTitle}</h2>
              <p className="text-xs text-slate-500 capitalize">Mode: {mode.replace(/([A-Z])/g, ' $1')}</p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {isProcessing ? (
            <div className="flex flex-col items-center justify-center py-16 gap-4">
              <div className="relative">
                <div className="w-12 h-12 rounded-full border-2 border-primary-200" />
                <div className="absolute inset-0 w-12 h-12 rounded-full border-2 border-primary-600 border-t-transparent animate-spin" />
                <div className="absolute inset-2 w-8 h-8 rounded-full border border-violet-300 border-b-transparent animate-spin-slow" />
              </div>
              <div className="text-center">
                <p className="text-sm font-semibold text-slate-700">AI is thinking…</p>
                <p className="text-xs text-slate-400 mt-1">Crafting the perfect suggestion</p>
              </div>
            </div>
          ) : (
            <>
              {sourceText && (
                <div className="mb-4 p-3 bg-slate-50 rounded-lg border border-slate-200">
                  <p className="text-xs font-medium text-slate-500 mb-1">Original:</p>
                  <p className="text-sm text-slate-600 line-clamp-3">{sourceText}</p>
                </div>
              )}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs font-medium text-slate-500">AI Suggestion:</p>
                  <button
                    onClick={handleCopy}
                    className="flex items-center gap-1 text-xs text-slate-400 hover:text-primary-600 transition-colors"
                  >
                    <Copy size={12} /> Copy
                  </button>
                </div>
                <textarea
                  value={suggestion}
                  onChange={e => dispatch(editSuggestion(e.target.value))}
                  className="w-full min-h-[200px] p-4 text-sm text-slate-700 bg-primary-50/40 border border-primary-100 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-primary-400 leading-relaxed"
                />
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        {!isProcessing && (
          <div className="flex items-center justify-between px-6 py-4 border-t border-slate-100 bg-slate-50/50 rounded-b-2xl">
            <button
              onClick={handleRegenerate}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
            >
              <RefreshCw size={14} />
              Regenerate
            </button>

            <div className="flex items-center gap-2">
              <button
                onClick={handleClose}
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAccept}
                className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors shadow-sm"
              >
                <Check size={14} />
                Accept
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
