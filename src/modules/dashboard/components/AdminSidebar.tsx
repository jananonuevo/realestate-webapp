import { NavLink, Link, useNavigate } from 'react-router-dom'
import { LayoutDashboard, Mail, Calendar, MessageSquare, LogOut, Building } from 'lucide-react'
import { useAuth } from '@/modules/auth/hooks/useAuth'
import { Button, buttonVariants } from '@/shared/ui/button'
import { cn } from '@/shared/lib/utils'

interface AdminSidebarProps {
  onClose?: () => void
}

const getNavLinkClassName = ({ isActive }: { isActive: boolean }) =>
  cn(
    'flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all',
    isActive
      ? 'bg-primary text-primary-foreground shadow-md shadow-primary/20'
      : 'text-muted-foreground hover:bg-muted hover:text-foreground',
  )

export const AdminSidebar = ({ onClose }: AdminSidebarProps) => {
  const navigate = useNavigate()
  const { signOut } = useAuth()

  const handleLogout = async () => {
    if (window.confirm('Are you sure you want to log out?')) {
      await signOut()
      navigate('/')
      if (onClose) onClose()
    }
  }

  const menuItems = [
    { to: '/admin', label: 'Admin Control Panel', icon: LayoutDashboard, end: true },
    { to: '/admin/emails', label: 'Email Blasts', icon: Mail },
    { to: '/admin/appointments', label: 'Appointments Page', icon: Calendar },
    { to: '/admin/inquiries', label: 'Inquiries Page', icon: MessageSquare },
  ]

  return (
    <div className="flex flex-col h-full bg-card border-r w-64">
      <div className="p-6">
        <h2 className="text-xl font-bold text-primary">Admin Panel</h2>
      </div>

      <nav className="flex-1 px-4 space-y-1">
        {menuItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onClose}
            className={getNavLinkClassName}
          >
            <item.icon className="w-5 h-5" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t space-y-2">
        <Link
          to="/"
          className={cn(
            buttonVariants({ variant: 'ghost' }),
            'w-full justify-start gap-3 text-primary hover:bg-primary/10 hover:text-primary',
          )}
        >
          <Building className="w-5 h-5" />
          Back to Website
        </Link>

        <Button
          variant="ghost"
          onClick={handleLogout}
          className="w-full justify-start gap-3 text-destructive hover:bg-destructive/10 hover:text-destructive"
        >
          <LogOut className="w-5 h-5" />
          Sign Out
        </Button>
      </div>
    </div>
  )
}
