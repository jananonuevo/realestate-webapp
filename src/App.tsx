import { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import { GlobalLoader } from '@/shared/ui/Loader'
import { MainLayout } from '@/shared/layouts/MainLayout'
import { ProtectedRoute } from '@/modules/auth/components/ProtectedRoute'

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
        <Route element={<MainLayout />}>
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
