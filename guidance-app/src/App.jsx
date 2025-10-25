import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import Home from './pages/Home'
import Login from './components/Auth/Login'
import Register from './components/Auth/Register'
import AdminDashboard from './pages/AdminDashboard'
import StudentDashboard from './pages/StudentDashboard'
import InstituteDashboard from './pages/InstituteDashboard'
import CompanyDashboard from './pages/CompanyDashboard'
import Courses from './pages/Courses'
import Jobs from './pages/Jobs'
import { useAuth } from './context/AuthContext'
import DebugFirebase from './components/DebugFirebase' // Add this

function App() {
  const { user, userRole } = useAuth()

   // Temporary: Show debug component
  if (window.location.search.includes('debug=firebase')) {
    return <DebugFirebase />
  }

  const getDashboard = () => {
    switch (userRole) {
      case 'admin':
        return <AdminDashboard />
      case 'student':
        return <StudentDashboard />
      case 'institute':
        return <InstituteDashboard />
      case 'company':
        return <CompanyDashboard />
      default:
        return <Home />
    }
  }

  return (
    <Layout>
      <Routes>
        <Route path="/" element={user ? getDashboard() : <Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/student" element={<StudentDashboard />} />
        <Route path="/institute" element={<InstituteDashboard />} />
        <Route path="/company" element={<CompanyDashboard />} />
      </Routes>
    </Layout>
  )
}

export default App