import { Suspense, lazy } from 'react'
import { Routes, Route, Link, Outlet } from 'react-router-dom'
import { GlobalLoader } from '@/shared/ui/Loader'
import { ProtectedRoute } from '@/modules/auth/components/ProtectedRoute'
import { Toaster } from 'react-hot-toast'
import { Menu, X } from 'lucide-react'
import { ConfirmationDialog } from '@/shared/ui/ConfirmationDialog'
import { useState } from 'react'

const Home = lazy(() => import('./modules/home/pages/Home'))
const Projects = lazy(() => import('./modules/projects/pages/Projects'))
const ProjectDetails = lazy(() => import('./modules/projects/pages/ProjectDetails'))
const Login = lazy(() => import('./modules/auth/pages/Login'))
const AdminDashboard = lazy(() => import('./modules/dashboard/pages/AdminDashboard'))
const EmailBlasts = lazy(() => import('./modules/email-blasts/pages/EmailBlasts'))
const Contact = lazy(() => import('./modules/contact/pages/Contact'))
const AppointmentsPage = lazy(() => import('./modules/appointments/pages/AppointmentsPage'))
const InquiriesPage = lazy(() => import('./modules/inquiries/pages/InquiriesPage'))

const AdminLayout = lazy(() => import('./modules/dashboard/layouts/AdminLayout'))

import { useAuth } from '@/modules/auth/hooks/useAuth'

const Layout = () => {
  const { user, signInWithGoogle, signOut } = useAuth()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false)

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/projects', label: 'Projects' },
    { to: '/contact', label: 'Contact Us' },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors overflow-x-hidden">
      <Toaster position="bottom-right" />
      
      <ConfirmationDialog 
        isOpen={showLogoutConfirm}
        onClose={() => setShowLogoutConfirm(false)}
        onConfirm={signOut}
        title="Confirm Logout"
        description="Are you sure you want to sign out? You will need to sign in again to access the admin dashboard."
        confirmText="Sign Out"
        variant="destructive"
      />

      <header className="sticky top-0 z-50 border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="font-heading font-extrabold text-2xl text-primary tracking-tight">
            (Insert Logo/Company Name Here)
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            {navLinks.map(link => (
              <Link key={link.to} to={link.to} className="hover:text-primary transition-colors">
                {link.label}
              </Link>
            ))}
            {user ? (
              <div className="flex items-center gap-4">
                <Link to="/admin" className="text-primary font-bold hover:underline transition-colors">
                  Dashboard
                </Link>
                <button 
                  onClick={() => setShowLogoutConfirm(true)}
                  className="bg-destructive text-destructive-foreground px-4 py-2 rounded-md hover:bg-destructive/90 transition-colors text-sm font-medium"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <button 
                onClick={signInWithGoogle}
                className="flex items-center gap-3 bg-white text-[#3c4043] border border-[#dadce0] px-4 py-2 rounded-md hover:bg-[#f8f9fa] hover:shadow-md transition-all font-medium text-sm"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Sign In with Google
              </button>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 hover:bg-muted rounded-md transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav Overlay */}
        {isMenuOpen && (
          <div className="md:hidden border-t bg-card animate-in slide-in-from-top duration-200">
            <nav className="container mx-auto px-4 py-6 flex flex-col gap-4">
              {navLinks.map(link => (
                <Link 
                  key={link.to} 
                  to={link.to} 
                  className="text-lg font-medium hover:text-primary transition-colors py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <hr className="border-border" />
              {user ? (
                <>
                  <Link 
                    to="/admin" 
                    className="text-lg font-bold text-primary py-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Dashboard
                  </Link>
                  <button 
                    onClick={() => {
                      setIsMenuOpen(false)
                      setShowLogoutConfirm(true)
                    }}
                    className="w-full bg-destructive text-destructive-foreground px-4 py-3 rounded-md font-medium text-center"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <button 
                  onClick={() => {
                    setIsMenuOpen(false)
                    signInWithGoogle()
                  }}
                  className="w-full flex items-center justify-center gap-3 bg-white text-[#3c4043] border border-[#dadce0] px-4 py-3 rounded-md font-medium text-center shadow-sm"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                  Sign In with Google
                </button>
              )}
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t py-12 bg-secondary text-secondary-foreground text-center">
         <p className="font-heading text-2xl mb-4">(Insert Logo/Company Name Here)</p>
         <p className="text-sm text-white/70">© {new Date().getFullYear()} (Insert Logo/Company Name Here). All rights reserved.</p>
      </footer>
    </div>
  )
}

function App() {
  return (
    <Suspense fallback={<GlobalLoader />}>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        {/* Admin Routes - No main site layout */}
        <Route element={<ProtectedRoute />}>
          <Route element={<AdminLayout />}>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/emails" element={<EmailBlasts />} />
            <Route path="/admin/appointments" element={<AppointmentsPage />} />
            <Route path="/admin/inquiries" element={<InquiriesPage />} />
          </Route>
        </Route>

        {/* Public Routes with main site layout */}
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:id" element={<ProjectDetails />} />
          <Route path="/contact" element={<Contact />} />
        </Route>
      </Routes>
    </Suspense>
  )
}

export default App
