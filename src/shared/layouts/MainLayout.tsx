import { useState } from 'react'
import { Link, Outlet } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { Menu } from 'lucide-react'
import { ConfirmationDialog } from '@/shared/ui/ConfirmationDialog'
import { Button, buttonVariants } from '@/shared/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/shared/ui/sheet'
import { useAuth } from '@/modules/auth/hooks/useAuth'

const GoogleIcon = ({ size = 18 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width={size} height={size}>
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
)

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact Us' },
]

export const MainLayout = () => {
  const { user, signInWithGoogle, signOut } = useAuth()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false)

  const handleMobileSignOutClick = () => {
    setIsMenuOpen(false)
    setShowLogoutConfirm(true)
  }

  const handleMobileSignInClick = () => {
    setIsMenuOpen(false)
    signInWithGoogle()
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground overflow-x-hidden">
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
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to} className="hover:text-primary transition-colors">
                {link.label}
              </Link>
            ))}
            {user ? (
              <div className="flex items-center gap-4">
                <Link to="/admin" className={buttonVariants({ variant: 'link', className: 'font-bold px-0' })}>
                  Dashboard
                </Link>
                <Button variant="destructive" size="sm" onClick={() => setShowLogoutConfirm(true)}>
                  Sign Out
                </Button>
              </div>
            ) : (
              <Button variant="outline" onClick={signInWithGoogle} className="gap-3 bg-white text-[#3c4043] border-[#dadce0] hover:bg-[#f8f9fa]">
                <GoogleIcon />
                Sign In with Google
              </Button>
            )}
          </nav>

          {/* Mobile Nav Drawer */}
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" aria-label="Toggle menu">
                <Menu size={24} />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetHeader>
                <SheetTitle className="text-left text-primary">Navigation</SheetTitle>
              </SheetHeader>
              <nav className="mt-6 flex flex-col gap-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="text-base font-medium hover:text-primary transition-colors py-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
                <hr className="border-border my-2" />
                {user ? (
                  <>
                    <Link
                      to="/admin"
                      className="text-base font-bold text-primary py-2"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Dashboard
                    </Link>
                    <Button
                      variant="destructive"
                      className="w-full"
                      onClick={handleMobileSignOutClick}
                    >
                      Sign Out
                    </Button>
                  </>
                ) : (
                  <Button
                    variant="outline"
                    className="w-full gap-3 bg-white text-[#3c4043] border-[#dadce0] hover:bg-[#f8f9fa]"
                    onClick={handleMobileSignInClick}
                  >
                    <GoogleIcon size={20} />
                    Sign In with Google
                  </Button>
                )}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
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
