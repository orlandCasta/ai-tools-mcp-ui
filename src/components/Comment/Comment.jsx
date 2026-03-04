import { formatDistanceToNow } from '../../utils/helpers'

const avatarColors = [
  'bg-blue-500',
  'bg-violet-500',
  'bg-emerald-500',
  'bg-orange-500',
  'bg-rose-500',
  'bg-cyan-500',
]

function getAvatarColor(name = '') {
  const idx = name.charCodeAt(0) % avatarColors.length
  return avatarColors[idx]
}

export default function Comment({ comment }) {
  const { author, text, createdAt } = comment
  const color = getAvatarColor(author?.name)

  return (
    <div className="flex gap-3 animate-fade-in">
      <div className={`w-8 h-8 rounded-full ${color} flex items-center justify-center flex-shrink-0 mt-0.5`}>
        <span className="text-white text-xs font-semibold">{author?.avatar}</span>
      </div>

      <div className="flex-1">
        <div className="flex items-baseline gap-2 mb-1">
          <span className="text-sm font-semibold text-slate-800">{author?.name}</span>
          <span className="text-xs text-slate-400">{formatDistanceToNow(createdAt)}</span>
        </div>
        <div className="bg-slate-50 rounded-xl rounded-tl-sm px-4 py-3 text-sm text-slate-700 leading-relaxed border border-slate-100">
          {text}
        </div>
      </div>
    </div>
  )
}
