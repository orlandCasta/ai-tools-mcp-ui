import { useNavigate } from 'react-router-dom'
import { Eye, MoreHorizontal, ArrowUpDown } from 'lucide-react'
import Badge from '../Badge/Badge'
import { formatDate } from '../../utils/helpers'

const avatarColors = [
  'bg-blue-500', 'bg-violet-500', 'bg-emerald-500', 'bg-orange-500', 'bg-rose-500',
]

function AvatarCell({ user }) {
  if (!user) return <span className="text-slate-400">—</span>
  const color = avatarColors[user.name.charCodeAt(0) % avatarColors.length]
  return (
    <div className="flex items-center gap-2">
      <div className={`w-7 h-7 rounded-full ${color} flex items-center justify-center flex-shrink-0`}>
        <span className="text-white text-xs font-semibold">{user.avatar}</span>
      </div>
      <span className="text-sm text-slate-700 hidden lg:block">{user.name}</span>
    </div>
  )
}

export default function TicketTable({ tickets }) {
  const navigate = useNavigate()

  if (tickets.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-16 text-center">
        <p className="text-slate-400 text-sm">No tickets match the current filters.</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[700px]">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/80">
              {['ID', 'Title', 'Status', 'Priority', 'Assignee', 'Created', ''].map((h, i) => (
                <th
                  key={i}
                  className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider whitespace-nowrap"
                >
                  <div className="flex items-center gap-1">
                    {h}
                    {i < 5 && h && <ArrowUpDown size={11} className="text-slate-400 opacity-50" />}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {tickets.map(ticket => (
              <tr
                key={ticket.id}
                onClick={() => navigate(`/tickets/${ticket.id}`)}
                className="hover:bg-slate-50 cursor-pointer transition-colors group"
              >
                <td className="px-4 py-3.5">
                  <span className="text-xs font-mono font-medium text-slate-400">{ticket.id}</span>
                </td>
                <td className="px-4 py-3.5 max-w-xs">
                  <p className="text-sm font-medium text-slate-800 truncate group-hover:text-primary-700 transition-colors">
                    {ticket.title}
                  </p>
                  {ticket.tags.length > 0 && (
                    <div className="flex gap-1 mt-1">
                      {ticket.tags.slice(0, 2).map(tag => (
                        <span key={tag} className="text-xs px-1.5 py-0.5 bg-slate-100 text-slate-500 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </td>
                <td className="px-4 py-3.5">
                  <Badge type="status" value={ticket.status} size="sm" />
                </td>
                <td className="px-4 py-3.5">
                  <Badge type="priority" value={ticket.priority} size="sm" />
                </td>
                <td className="px-4 py-3.5">
                  <AvatarCell user={ticket.assignee} />
                </td>
                <td className="px-4 py-3.5 whitespace-nowrap">
                  <span className="text-sm text-slate-500">{formatDate(ticket.createdAt)}</span>
                </td>
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={e => { e.stopPropagation(); navigate(`/tickets/${ticket.id}`) }}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-primary-600 hover:bg-primary-50 transition-colors"
                      title="View"
                    >
                      <Eye size={15} />
                    </button>
                    <button
                      onClick={e => e.stopPropagation()}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
                      title="More"
                    >
                      <MoreHorizontal size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
