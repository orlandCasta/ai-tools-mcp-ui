import { useState, useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import {
  Search, Bell, ChevronDown, User, Settings, LogOut,
  Zap, Menu, X,
} from 'lucide-react'
import { toggleSidebar } from '../../store/slices/uiSlice'

const navLinks = [
  { label: 'Dashboard', to: '/'        },
  { label: 'Tickets',   to: '/tickets' },
]

export default function Navbar() {
  const dispatch    = useDispatch()
  const navigate    = useNavigate()
  const user        = useSelector(s => s.user.currentUser)
  const [search,      setSearch]      = useState('')
  const [dropOpen,    setDropOpen]    = useState(false)
  const [notifOpen,   setNotifOpen]   = useState(false)
  const dropRef  = useRef(null)
  const notifRef = useRef(null)

  useEffect(() => {
    function handler(e) {
      if (dropRef.current  && !dropRef.current.contains(e.target))  setDropOpen(false)
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  function handleSearch(e) {
    e.preventDefault()
    if (search.trim()) navigate(`/tickets?q=${encodeURIComponent(search.trim())}`)
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-slate-200 h-16 flex items-center px-4 gap-4">
      {/* Sidebar toggle */}
      <button
        onClick={() => dispatch(toggleSidebar())}
        className="p-2 rounded-lg text-slate-500 hover:text-slate-700 hover:bg-slate-100 transition-colors"
      >
        <Menu size={18} />
      </button>

      {/* Logo */}
      <Link to="/" className="flex items-center gap-2 flex-shrink-0">
        <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center shadow-sm">
          <Zap size={16} className="text-white" fill="white" />
        </div>
        <span className="font-bold text-slate-800 text-lg tracking-tight">
          DevTrack <span className="text-primary-600">AI</span>
        </span>
      </Link>

      {/* Nav links */}
      <nav className="hidden md:flex items-center gap-1 ml-2">
        {navLinks.map(link => (
          <Link
            key={link.to}
            to={link.to}
            className="px-3 py-1.5 rounded-lg text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
          >
            {link.label}
          </Link>
        ))}
      </nav>

      {/* Search */}
      <form onSubmit={handleSearch} className="flex-1 max-w-md mx-auto">
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search tickets…"
            className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent placeholder-slate-400 transition-all"
          />
          <kbd className="absolute right-3 top-1/2 -translate-y-1/2 hidden sm:inline-flex items-center px-1.5 py-0.5 text-xs text-slate-400 bg-slate-100 rounded border border-slate-200">
            ⌘K
          </kbd>
        </div>
      </form>

      <div className="flex items-center gap-2 ml-auto">
        {/* Create button */}
        <Link
          to="/create"
          className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors shadow-sm"
        >
          <span className="text-lg leading-none">+</span>
          Create
        </Link>

        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setNotifOpen(p => !p)}
            className="relative p-2 rounded-lg text-slate-500 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <Bell size={18} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
          </button>

          {notifOpen && (
            <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-lg border border-slate-200 py-2 animate-fade-in">
              <div className="px-4 py-2 border-b border-slate-100">
                <span className="text-sm font-semibold text-slate-800">Notifications</span>
              </div>
              {[
                { msg: 'Sarah commented on TKT-001', time: '5m ago', unread: true  },
                { msg: 'TKT-005 status changed to Blocked', time: '1h ago', unread: true  },
                { msg: 'You were assigned to TKT-006', time: '2h ago', unread: false },
              ].map((n, i) => (
                <div key={i} className={`px-4 py-3 hover:bg-slate-50 cursor-pointer flex gap-3 transition-colors ${n.unread ? 'bg-blue-50/40' : ''}`}>
                  {n.unread && <span className="w-2 h-2 mt-1.5 rounded-full bg-primary-600 flex-shrink-0" />}
                  {!n.unread && <span className="w-2 h-2 mt-1.5 rounded-full bg-transparent flex-shrink-0" />}
                  <div>
                    <p className="text-sm text-slate-700">{n.msg}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{n.time}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* User avatar */}
        <div className="relative" ref={dropRef}>
          <button
            onClick={() => setDropOpen(p => !p)}
            className="flex items-center gap-2 pl-2 pr-1 py-1.5 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <div className="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center">
              <span className="text-white text-xs font-bold">{user?.avatar}</span>
            </div>
            <span className="hidden sm:block text-sm font-medium text-slate-700 max-w-[100px] truncate">
              {user?.name}
            </span>
            <ChevronDown size={14} className="text-slate-400" />
          </button>

          {dropOpen && (
            <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-lg border border-slate-200 py-1 animate-fade-in">
              <div className="px-4 py-3 border-b border-slate-100">
                <p className="text-sm font-semibold text-slate-800">{user?.name}</p>
                <p className="text-xs text-slate-500 mt-0.5">{user?.email}</p>
                <span className="mt-1 inline-block text-xs text-primary-600 bg-primary-50 px-2 py-0.5 rounded-full">
                  {user?.role}
                </span>
              </div>
              <Link
                to="/profile"
                onClick={() => setDropOpen(false)}
                className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors"
              >
                <User size={15} />
                Profile
              </Link>
              <button className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors">
                <Settings size={15} />
                Settings
              </button>
              <div className="border-t border-slate-100 mt-1 pt-1">
                <button className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors">
                  <LogOut size={15} />
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
