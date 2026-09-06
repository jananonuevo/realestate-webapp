import { NavLink, Link } from 'react-router-dom'
import { LayoutDashboard, Mail, Calendar, MessageSquare, LogOut, X, Building } from 'lucide-react'
import { supabase } from '../../../shared/lib/supabase'
import { useNavigate } from 'react-router-dom'

interface AdminSidebarProps {
  onClose?: () => void
}

export const AdminSidebar = ({ onClose }: AdminSidebarProps) => {
  const navigate = useNavigate()

  const handleLogout = async () => {
    if (window.confirm('Are you sure you want to log out?')) {
      await supabase.auth.signOut()
      navigate('/')
      if (onClose) onClose()
    }
  }

  const menuItems = [
    {
      to: '/admin',
      label: 'Admin Control Panel',
      icon: LayoutDashboard,
      end: true
    },
    {
      to: '/admin/emails',
      label: 'Email Blasts',
      icon: Mail
    },
    {
      to: '/admin/appointments',
      label: 'Appointments Page',
      icon: Calendar
    },
    {
      to: '/admin/inquiries',
      label: 'Inquiries Page',
      icon: MessageSquare
    }
  ]

  return (
    <div className="flex flex-col h-full bg-card border-r w-64">
      <div className="p-6 flex items-center justify-between">
        <h2 className="text-xl font-bold text-primary">Admin Panel</h2>
        {onClose && (
          <button onClick={onClose} className="lg:hidden p-2 hover:bg-muted rounded-md">
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <nav className="flex-1 px-4 space-y-1">
        {menuItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                isActive
                  ? 'bg-primary text-primary-foreground shadow-md shadow-primary/20'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`
            }
          >
            <item.icon className="w-5 h-5" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t space-y-2">
        <Link
          to="/"
          className="flex items-center gap-3 px-4 py-3 w-full rounded-lg text-sm font-medium text-primary hover:bg-primary/10 transition-colors"
        >
          <Building className="w-5 h-5" />
          Back to Website
        </Link>

        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 w-full rounded-lg text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          Sign Out
        </button>
      </div>
    </div>
  )
}
