import { NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'
import {
  LayoutDashboard, Ticket, ListChecks, Sparkles, Settings, ChevronLeft, Users,
} from 'lucide-react'

const links = [
  { to: '/',          icon: LayoutDashboard, label: 'Dashboard'       },
  { to: '/tickets',   icon: ListChecks,      label: 'All Tickets'     },
  { to: '/create',    icon: Ticket,          label: 'Create Ticket'   },
  { to: '/ai',        icon: Sparkles,        label: 'AI Suggestions'  },
  { to: '/usuarios',  icon: Users,           label: 'Usuarios'        },
  { to: '/settings',  icon: Settings,        label: 'Settings'        },
]

export default function Sidebar() {
  const collapsed = useSelector(s => s.ui.sidebarCollapsed)

  return (
    <aside
      className={`
        fixed top-16 left-0 bottom-0 z-40
        bg-white border-r border-slate-200
        flex flex-col
        transition-all duration-300 ease-in-out
        ${collapsed ? 'w-16' : 'w-60'}
      `}
    >
      <nav className="flex-1 px-2 py-4 space-y-0.5 overflow-y-auto">
        {links.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 group
               ${isActive
                 ? 'bg-primary-50 text-primary-700'
                 : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
               }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  size={18}
                  className={`flex-shrink-0 transition-colors ${isActive ? 'text-primary-600' : 'text-slate-400 group-hover:text-slate-600'}`}
                />
                <span
                  className={`whitespace-nowrap transition-all duration-300 ${collapsed ? 'opacity-0 w-0 overflow-hidden' : 'opacity-100'}`}
                >
                  {label}
                </span>
                {isActive && !collapsed && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-primary-600" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {!collapsed && (
        <div className="px-3 py-4 border-t border-slate-100">
          <div className="bg-gradient-to-br from-primary-50 to-blue-50 rounded-xl p-3 border border-primary-100">
            <div className="flex items-center gap-2 mb-1.5">
              <Sparkles size={14} className="text-primary-600" />
              <span className="text-xs font-semibold text-primary-700">AI Credits</span>
            </div>
            <div className="w-full bg-white rounded-full h-1.5 mb-1">
              <div className="bg-primary-500 h-1.5 rounded-full" style={{ width: '72%' }} />
            </div>
            <p className="text-xs text-slate-500">720 / 1000 used</p>
          </div>
        </div>
      )}

      {collapsed && (
        <div className="px-2 py-3 border-t border-slate-100 flex justify-center">
          <div className="w-2 h-2 rounded-full bg-primary-400" title="AI Credits: 72%" />
        </div>
      )}
    </aside>
  )
}
