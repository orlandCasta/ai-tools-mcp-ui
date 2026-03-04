import { useState, useRef } from 'react'
import { useDispatch } from 'react-redux'
import {
  Sparkles, X, Tag, ChevronDown, Lightbulb, Code2, AlignLeft,
  ClipboardList, Bug, Loader2,
} from 'lucide-react'
import { startProcessing, setProcessingResult } from '../../store/slices/aiSlice'
import { openModal } from '../../store/slices/uiSlice'
import { aiResponses, users } from '../../data/mockData'
import AIModal from '../AIModal/AIModal'

const statuses   = ['Open', 'In Progress', 'Closed', 'Blocked']
const priorities = ['Low', 'Medium', 'High', 'Critical']

const aiActions = [
  { mode: 'technical',   label: 'Make more technical',          icon: Code2,         title: 'Technical Rewrite'       },
  { mode: 'concise',     label: 'Make more concise',            icon: AlignLeft,      title: 'Concise Version'         },
  { mode: 'acceptance',  label: 'Convert to acceptance criteria',icon: ClipboardList, title: 'Acceptance Criteria'     },
  { mode: 'steps',       label: 'Generate steps to reproduce',  icon: Bug,           title: 'Steps to Reproduce'      },
]

export default function TicketForm({ initialValues = {}, onSubmit, isEdit = false }) {
  const dispatch = useDispatch()

  const [form, setForm] = useState({
    title:       initialValues.title       || '',
    description: initialValues.description || '',
    priority:    initialValues.priority    || 'Medium',
    status:      initialValues.status      || 'Open',
    assigneeId:  initialValues.assignee?.id || '',
    tags:        initialValues.tags        || [],
  })
  const [tagInput,      setTagInput]      = useState('')
  const [aiLoading,     setAiLoading]     = useState(false)
  const [aiPanelOpen,   setAiPanelOpen]   = useState(false)
  const descRef = useRef(null)

  function set(key, val) {
    setForm(p => ({ ...p, [key]: val }))
  }

  function addTag(e) {
    if ((e.key === 'Enter' || e.key === ',') && tagInput.trim()) {
      e.preventDefault()
      const tag = tagInput.trim().toLowerCase()
      if (!form.tags.includes(tag)) set('tags', [...form.tags, tag])
      setTagInput('')
    }
  }

  function removeTag(tag) {
    set('tags', form.tags.filter(t => t !== tag))
  }

  function triggerAI(mode, title, modalTitle) {
    setAiLoading(true)
    dispatch(startProcessing({ mode, sourceText: form.description, modalTitle }))
    dispatch(openModal('ai'))
    setTimeout(() => {
      const fn = aiResponses[mode]
      dispatch(setProcessingResult(fn ? fn(form.description) : ''))
      setAiLoading(false)
    }, 2000)
  }

  function handleImprove() {
    setAiPanelOpen(false)
    triggerAI('improve', 'Improve with AI', 'Improved Description')
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.title.trim()) return
    const assignee = users.find(u => u.id === form.assigneeId) || null
    onSubmit?.({ ...form, assignee, tags: form.tags })
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Title */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">
            Title <span className="text-red-500">*</span>
          </label>
          <input
            value={form.title}
            onChange={e => set('title', e.target.value)}
            placeholder="Short, descriptive title…"
            required
            className="w-full px-4 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-slate-800 placeholder-slate-400 transition-all"
          />
        </div>

        {/* Description + AI */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">Description</label>
          <textarea
            ref={descRef}
            value={form.description}
            onChange={e => set('description', e.target.value)}
            placeholder="Describe the issue, feature request, or task in detail…"
            rows={6}
            className="w-full px-4 py-3 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-slate-800 placeholder-slate-400 resize-none leading-relaxed transition-all"
          />

          {/* AI Assistance Panel */}
          <div className="mt-2 bg-gradient-to-r from-slate-50 to-blue-50/50 rounded-xl border border-slate-200 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-md bg-gradient-to-br from-primary-500 to-violet-500 flex items-center justify-center">
                  <Sparkles size={12} className="text-white" />
                </div>
                <span className="text-sm font-semibold text-slate-700">AI Assistance</span>
                <span className="text-xs text-slate-400 hidden sm:block">Enhance your description</span>
              </div>
              <button
                type="button"
                onClick={() => setAiPanelOpen(p => !p)}
                className="p-1 rounded text-slate-400 hover:text-slate-600 transition-colors"
              >
                <ChevronDown size={16} className={`transition-transform ${aiPanelOpen ? 'rotate-180' : ''}`} />
              </button>
            </div>

            <div className={`transition-all duration-300 ${aiPanelOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
              <div className="px-4 pb-4 space-y-3">
                {/* Main improve button */}
                <button
                  type="button"
                  onClick={handleImprove}
                  disabled={aiLoading || !form.description.trim()}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-primary-600 to-violet-600 text-white text-sm font-semibold rounded-lg hover:from-primary-700 hover:to-violet-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm"
                >
                  {aiLoading ? (
                    <Loader2 size={15} className="animate-spin" />
                  ) : (
                    <Sparkles size={15} />
                  )}
                  {aiLoading ? 'Processing…' : '✨ Improve with AI'}
                </button>

                <p className="text-xs text-center text-slate-400">— or choose a specific action —</p>

                {/* Secondary AI actions */}
                <div className="grid grid-cols-2 gap-2">
                  {aiActions.map(action => (
                    <button
                      key={action.mode}
                      type="button"
                      onClick={() => triggerAI(action.mode, action.label, action.title)}
                      disabled={aiLoading || !form.description.trim()}
                      className="flex items-center gap-2 px-3 py-2 bg-white text-slate-600 text-xs font-medium rounded-lg border border-slate-200 hover:bg-slate-50 hover:border-primary-200 hover:text-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                      <action.icon size={13} className="text-slate-400 flex-shrink-0" />
                      {action.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Collapsed hint */}
            {!aiPanelOpen && (
              <div className="px-4 pb-3">
                <button
                  type="button"
                  onClick={handleImprove}
                  disabled={aiLoading || !form.description.trim()}
                  className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white text-xs font-semibold rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm"
                >
                  {aiLoading ? <Loader2 size={13} className="animate-spin" /> : <Sparkles size={13} />}
                  {aiLoading ? 'Processing…' : 'Improve with AI'}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Priority + Status row */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Priority</label>
            <select
              value={form.priority}
              onChange={e => set('priority', e.target.value)}
              className="w-full px-3 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-slate-700 transition-all"
            >
              {priorities.map(p => <option key={p}>{p}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Status</label>
            <select
              value={form.status}
              onChange={e => set('status', e.target.value)}
              className="w-full px-3 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-slate-700 transition-all"
            >
              {statuses.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
        </div>

        {/* Assignee */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">Assignee</label>
          <select
            value={form.assigneeId}
            onChange={e => set('assigneeId', e.target.value)}
            className="w-full px-3 py-2.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-slate-700 transition-all"
          >
            <option value="">Unassigned</option>
            {users.map(u => (
              <option key={u.id} value={u.id}>{u.name} — {u.role}</option>
            ))}
          </select>
        </div>

        {/* Tags */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">
            Tags
            <span className="ml-1.5 text-xs font-normal text-slate-400">Press Enter or , to add</span>
          </label>
          <div className="flex flex-wrap gap-2 p-3 bg-white border border-slate-200 rounded-lg min-h-[46px] focus-within:ring-2 focus-within:ring-primary-500 focus-within:border-transparent transition-all">
            {form.tags.map(tag => (
              <span key={tag} className="inline-flex items-center gap-1 px-2 py-0.5 bg-primary-100 text-primary-700 text-xs rounded-md font-medium">
                <Tag size={10} />
                {tag}
                <button type="button" onClick={() => removeTag(tag)} className="ml-0.5 hover:text-primary-900">
                  <X size={11} />
                </button>
              </span>
            ))}
            <input
              value={tagInput}
              onChange={e => setTagInput(e.target.value)}
              onKeyDown={addTag}
              placeholder={form.tags.length === 0 ? 'bug, frontend, auth…' : ''}
              className="flex-1 min-w-[120px] text-sm text-slate-700 placeholder-slate-400 outline-none bg-transparent"
            />
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={() => window.history.back()}
            className="px-5 py-2.5 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-2.5 text-sm font-semibold text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-colors shadow-sm"
          >
            {isEdit ? 'Save Changes' : 'Create Ticket'}
          </button>
        </div>
      </form>

      <AIModal onAccept={text => set('description', text)} />
    </>
  )
}
