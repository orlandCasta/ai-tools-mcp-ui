import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import {
  ArrowLeft, MessageSquare, Clock, User, Tag, History,
  Sparkles, Send, Loader2, ChevronDown, ChevronUp, MoreHorizontal,
  Edit3, CheckCircle2,
} from 'lucide-react'
import { setSelectedTicket, addComment } from '../../store/slices/ticketsSlice'
import { startProcessing, setProcessingResult } from '../../store/slices/aiSlice'
import { openModal } from '../../store/slices/uiSlice'
import Badge from '../../components/Badge/Badge'
import Comment from '../../components/Comment/Comment'
import AIModal from '../../components/AIModal/AIModal'
import { formatDate, formatDistanceToNow } from '../../utils/helpers'
import { aiResponses, currentUser } from '../../data/mockData'

function MetaRow({ icon: Icon, label, children }) {
  return (
    <div className="flex items-start gap-3 py-3 border-b border-slate-100 last:border-0">
      <Icon size={15} className="text-slate-400 mt-0.5 flex-shrink-0" />
      <div className="flex-1 min-w-0">
        <p className="text-xs font-medium text-slate-500 mb-0.5">{label}</p>
        <div className="text-sm text-slate-700">{children}</div>
      </div>
    </div>
  )
}

const avatarColors = ['bg-blue-500','bg-violet-500','bg-emerald-500','bg-orange-500','bg-rose-500']
function Avatar({ user, size = 'md' }) {
  const color = avatarColors[(user?.name || '').charCodeAt(0) % avatarColors.length]
  const cls   = size === 'lg' ? 'w-9 h-9 text-sm' : 'w-7 h-7 text-xs'
  return (
    <div className={`${cls} rounded-full ${color} flex items-center justify-center flex-shrink-0`}>
      <span className="text-white font-semibold">{user?.avatar}</span>
    </div>
  )
}

export default function TicketDetail() {
  const { id }   = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const ticket   = useSelector(s => s.tickets.selectedTicket)
  const aiState  = useSelector(s => s.ai)

  const [comment,      setComment]      = useState('')
  const [aiComment,    setAiComment]    = useState('')
  const [historyOpen,  setHistoryOpen]  = useState(false)
  const [commentLoading, setCommentLoading] = useState(false)

  useEffect(() => {
    dispatch(setSelectedTicket(id))
  }, [id])

  if (!ticket) {
    return (
      <div className="p-6 text-center">
        <p className="text-slate-400 mb-4">Ticket not found.</p>
        <Link to="/tickets" className="text-primary-600 hover:underline text-sm">← Back to tickets</Link>
      </div>
    )
  }

  function handleAddComment(e) {
    e.preventDefault()
    if (!comment.trim()) return
    dispatch(addComment({
      ticketId: ticket.id,
      comment: {
        id:        `c${Date.now()}`,
        author:    currentUser,
        text:      comment.trim(),
        createdAt: new Date().toISOString(),
      },
    }))
    setComment('')
  }

  function handleAskAI() {
    dispatch(startProcessing({
      mode:       'improve',
      sourceText: ticket.description,
      modalTitle: `AI Analysis: ${ticket.id}`,
    }))
    dispatch(openModal('ai'))
    setTimeout(() => {
      dispatch(setProcessingResult(
        `**AI Analysis for ${ticket.id}:**\n\n` +
        `Based on the ticket description, this issue involves ${ticket.title.toLowerCase()}. ` +
        `The ${ticket.priority.toLowerCase()} priority classification appears appropriate given the ${ticket.status.toLowerCase()} status.\n\n` +
        `**Suggested next steps:**\n` +
        `1. Review the existing implementation and identify the root cause\n` +
        `2. Create a test case that reproduces the issue consistently\n` +
        `3. Implement the fix with proper error handling\n` +
        `4. Update documentation if API or behavior changes\n` +
        `5. Request code review from a senior team member\n\n` +
        `**Estimated complexity:** ${ticket.priority === 'Critical' || ticket.priority === 'High' ? 'High — allocate 2-3 days' : 'Medium — allocate 1-2 days'}`
      ))
    }, 2200)
  }

  function handleEnhanceComment() {
    if (!comment.trim()) return
    setCommentLoading(true)
    setTimeout(() => {
      const improved = `${comment.trim()} Additionally, I've verified this behavior across multiple environments and the issue is consistently reproducible. The root cause appears to be related to ${ticket.tags[0] || 'the described component'} and may require coordination with the ${ticket.assignee?.role || 'assigned'} team.`
      setComment(improved)
      setCommentLoading(false)
    }, 1500)
  }

  return (
    <>
      <div className="p-6 max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-slate-500 mb-6">
          <button onClick={() => navigate(-1)} className="flex items-center gap-1.5 hover:text-slate-700 transition-colors">
            <ArrowLeft size={15} />
            Back
          </button>
          <span>/</span>
          <Link to="/tickets" className="hover:text-primary-600 transition-colors">Tickets</Link>
          <span>/</span>
          <span className="font-mono text-slate-700 font-medium">{ticket.id}</span>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* ─── LEFT COLUMN (main content) ─── */}
          <div className="xl:col-span-2 space-y-5">
            {/* Title & badges */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <div className="flex items-start justify-between gap-3 mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap mb-3">
                    <span className="text-xs font-mono font-semibold text-slate-400">{ticket.id}</span>
                    <Badge type="status"   value={ticket.status}   />
                    <Badge type="priority" value={ticket.priority} />
                  </div>
                  <h1 className="text-xl font-bold text-slate-900 leading-snug">{ticket.title}</h1>
                </div>
                <button className="p-2 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors flex-shrink-0">
                  <MoreHorizontal size={18} />
                </button>
              </div>

              {ticket.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {ticket.tags.map(tag => (
                    <span key={tag} className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-100 text-slate-600 text-xs rounded-full font-medium">
                      <Tag size={10} />
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Description */}
              <div className="prose prose-sm max-w-none">
                <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Description</h3>
                <div className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap bg-slate-50 rounded-lg p-4 border border-slate-100">
                  {ticket.description || <span className="text-slate-400 italic">No description provided.</span>}
                </div>
              </div>

              {/* Ask AI button */}
              <div className="mt-5 flex items-center gap-3">
                <button
                  onClick={handleAskAI}
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary-600 to-violet-600 text-white text-sm font-semibold rounded-lg hover:from-primary-700 hover:to-violet-700 transition-all shadow-sm"
                >
                  <Sparkles size={14} />
                  Ask AI about this ticket
                </button>
                <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
                  <Edit3 size={14} />
                  Edit
                </button>
              </div>
            </div>

            {/* Comments */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <div className="flex items-center gap-2 mb-5">
                <MessageSquare size={16} className="text-slate-500" />
                <h2 className="text-sm font-semibold text-slate-800">Comments</h2>
                <span className="text-xs font-medium px-2 py-0.5 bg-slate-100 text-slate-500 rounded-full">
                  {ticket.comments.length}
                </span>
              </div>

              <div className="space-y-5 mb-6">
                {ticket.comments.length === 0 && (
                  <p className="text-sm text-slate-400 text-center py-6 bg-slate-50 rounded-xl">
                    No comments yet. Be the first to comment!
                  </p>
                )}
                {ticket.comments.map(c => <Comment key={c.id} comment={c} />)}
              </div>

              {/* New comment form */}
              <div className="border-t border-slate-100 pt-5">
                <div className="flex gap-3">
                  <Avatar user={currentUser} size="md" />
                  <div className="flex-1">
                    <textarea
                      value={comment}
                      onChange={e => setComment(e.target.value)}
                      onKeyDown={e => { if (e.key === 'Enter' && e.metaKey) handleAddComment(e) }}
                      placeholder="Add a comment… (⌘Enter to submit)"
                      rows={3}
                      className="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-slate-700 placeholder-slate-400 resize-none leading-relaxed transition-all"
                    />
                    <div className="flex items-center justify-between mt-2">
                      <button
                        type="button"
                        onClick={handleEnhanceComment}
                        disabled={!comment.trim() || commentLoading}
                        className="flex items-center gap-1.5 text-xs font-medium text-primary-600 hover:text-primary-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                      >
                        {commentLoading
                          ? <Loader2 size={12} className="animate-spin" />
                          : <Sparkles size={12} />}
                        Enhance with AI
                      </button>
                      <button
                        onClick={handleAddComment}
                        disabled={!comment.trim()}
                        className="flex items-center gap-2 px-4 py-1.5 bg-primary-600 text-white text-sm font-semibold rounded-lg hover:bg-primary-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                      >
                        <Send size={13} />
                        Reply
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ─── RIGHT COLUMN (metadata) ─── */}
          <div className="space-y-5">
            {/* Metadata card */}
            <div className="bg-white rounded-xl border border-slate-200 p-5">
              <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Details</h3>

              <MetaRow icon={User} label="Assignee">
                {ticket.assignee ? (
                  <div className="flex items-center gap-2">
                    <Avatar user={ticket.assignee} />
                    <div>
                      <p className="text-sm font-medium text-slate-800">{ticket.assignee.name}</p>
                      <p className="text-xs text-slate-400">{ticket.assignee.role}</p>
                    </div>
                  </div>
                ) : (
                  <span className="text-slate-400 italic text-sm">Unassigned</span>
                )}
              </MetaRow>

              <MetaRow icon={User} label="Created by">
                <div className="flex items-center gap-2">
                  <Avatar user={ticket.createdBy} />
                  <span className="text-sm font-medium text-slate-700">{ticket.createdBy?.name}</span>
                </div>
              </MetaRow>

              <MetaRow icon={Clock} label="Created">
                <span>{formatDate(ticket.createdAt)}</span>
              </MetaRow>

              <MetaRow icon={Clock} label="Last updated">
                <span>{formatDistanceToNow(ticket.updatedAt)}</span>
              </MetaRow>

              {ticket.tags.length > 0 && (
                <MetaRow icon={Tag} label="Tags">
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {ticket.tags.map(tag => (
                      <span key={tag} className="px-2 py-0.5 bg-slate-100 text-slate-600 text-xs rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                </MetaRow>
              )}
            </div>

            {/* Status quick-change */}
            <div className="bg-white rounded-xl border border-slate-200 p-5">
              <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Status</h3>
              <div className="grid grid-cols-2 gap-2">
                {['Open', 'In Progress', 'Closed', 'Blocked'].map(s => (
                  <button
                    key={s}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-all ${
                      ticket.status === s
                        ? 'border-primary-400 bg-primary-50 text-primary-700'
                        : 'border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {ticket.status === s && <CheckCircle2 size={11} className="inline mr-1 text-primary-500" />}
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* History */}
            <div className="bg-white rounded-xl border border-slate-200 p-5">
              <button
                onClick={() => setHistoryOpen(p => !p)}
                className="w-full flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <History size={14} className="text-slate-400" />
                  <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Activity History</h3>
                  <span className="text-xs bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded-full">
                    {ticket.history?.length || 0}
                  </span>
                </div>
                {historyOpen
                  ? <ChevronUp size={14} className="text-slate-400" />
                  : <ChevronDown size={14} className="text-slate-400" />
                }
              </button>

              {historyOpen && (
                <div className="mt-4 space-y-3 animate-fade-in">
                  {ticket.history?.map((h, i) => (
                    <div key={i} className="flex gap-3">
                      <div className="flex flex-col items-center">
                        <div className="w-2 h-2 rounded-full bg-primary-400 mt-1 flex-shrink-0" />
                        {i < ticket.history.length - 1 && (
                          <div className="w-px flex-1 bg-slate-200 mt-1" />
                        )}
                      </div>
                      <div className="pb-3">
                        <p className="text-xs text-slate-700 font-medium">{h.action}</p>
                        <p className="text-xs text-slate-400 mt-0.5">
                          {h.user?.name} · {formatDistanceToNow(h.date)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <AIModal />
    </>
  )
}
