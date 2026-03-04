import { useEffect } from 'react'
import { Provider, useSelector, useDispatch } from 'react-redux'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { store } from './store/store'
import Navbar  from './components/Navbar/Navbar'
import Sidebar from './components/Sidebar/Sidebar'
import Dashboard    from './pages/Dashboard/Dashboard'
import Tickets      from './pages/Tickets/Tickets'
import CreateTicket from './pages/CreateTicket/CreateTicket'
import TicketDetail from './pages/TicketDetail/TicketDetail'
import Profile      from './pages/Profile/Profile'
import Usuarios     from './pages/Usuarios/Usuarios'
import { clearNotification } from './store/slices/uiSlice'
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react'

/* ─── Toast notification ─── */
function Toast() {
  const dispatch     = useDispatch()
  const notification = useSelector(s => s.ui.notification)

  useEffect(() => {
    if (!notification) return
    const timer = setTimeout(() => dispatch(clearNotification()), 4000)
    return () => clearTimeout(timer)
  }, [notification])

  if (!notification) return null

  const icons  = { success: CheckCircle2, error: AlertCircle, info: Info }
  const colors = {
    success: 'bg-emerald-50 border-emerald-200 text-emerald-800',
    error:   'bg-red-50    border-red-200    text-red-800',
    info:    'bg-blue-50   border-blue-200   text-blue-800',
  }
  const Icon = icons[notification.type] || Info

  return (
    <div className="fixed bottom-6 right-6 z-[60] animate-fade-in">
      <div className={`flex items-center gap-3 px-4 py-3 rounded-xl border shadow-lg ${colors[notification.type] || colors.info}`}>
        <Icon size={16} />
        <span className="text-sm font-medium">{notification.message}</span>
        <button
          onClick={() => dispatch(clearNotification())}
          className="ml-1 opacity-60 hover:opacity-100 transition-opacity"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  )
}

/* ─── Layout wrapper (reads Redux state) ─── */
function Layout() {
  const collapsed = useSelector(s => s.ui.sidebarCollapsed)
  const offset    = collapsed ? 'ml-16' : 'ml-60'

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <Sidebar />

      <main className={`${offset} pt-16 min-h-screen transition-all duration-300`}>
        <Routes>
          <Route path="/"          element={<Dashboard    />} />
          <Route path="/tickets"   element={<Tickets      />} />
          <Route path="/tickets/:id" element={<TicketDetail />} />
          <Route path="/create"    element={<CreateTicket />} />
          <Route path="/profile"   element={<Profile      />} />
          <Route path="/usuarios"  element={<Usuarios     />} />
          {/* Catch-all */}
          <Route path="*"          element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Toast />
    </div>
  )
}

/* ─── Root ─── */
export default function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Layout />
      </BrowserRouter>
    </Provider>
  )
}
