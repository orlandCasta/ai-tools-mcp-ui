import { useNavigate } from 'react-router-dom'
import { MessageSquare, Clock } from 'lucide-react'
import Badge from '../Badge/Badge'
import { formatDistanceToNow } from '../../utils/helpers'

export default function TicketCard({ ticket }) {
  const navigate = useNavigate()

  return (
    <div
      onClick={() => navigate(`/tickets/${ticket.id}`)}
      className="bg-white rounded-xl border border-slate-200 p-4 cursor-pointer hover:shadow-card-hover hover:border-slate-300 transition-all duration-200 group"
    >
      <div className="flex items-start justify-between gap-2 mb-3">
        <span className="text-xs font-mono text-slate-400 font-medium">{ticket.id}</span>
        <Badge type="priority" value={ticket.priority} size="sm" />
      </div>

      <h3 className="text-sm font-semibold text-slate-800 mb-3 line-clamp-2 group-hover:text-primary-700 transition-colors">
        {ticket.title}
      </h3>

      <div className="flex items-center gap-2 flex-wrap mb-3">
        <Badge type="status" value={ticket.status} size="sm" />
        {ticket.tags.slice(0, 2).map(tag => (
          <span key={tag} className="text-xs px-2 py-0.5 bg-slate-100 text-slate-500 rounded-full">
            {tag}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between text-xs text-slate-400">
        <div className="flex items-center gap-1.5">
          {ticket.assignee && (
            <div className="flex items-center gap-1">
              <div className="w-5 h-5 rounded-full bg-primary-500 flex items-center justify-center">
                <span className="text-white text-[9px] font-bold">{ticket.assignee.avatar}</span>
              </div>
              <span className="text-slate-500">{ticket.assignee.name.split(' ')[0]}</span>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1">
            <MessageSquare size={11} />
            {ticket.comments.length}
          </span>
          <span className="flex items-center gap-1">
            <Clock size={11} />
            {formatDistanceToNow(ticket.updatedAt)}
          </span>
        </div>
      </div>
    </div>
  )
}
