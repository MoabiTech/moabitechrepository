import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const Sidebar = ({ isOpen }) => {
  const { userRole } = useAuth()
  const location = useLocation()

  const isActiveLink = (path) => {
    return location.pathname === path ? 'active' : ''
  }

  const AdminSidebar = () => (
    <>
      <li className="nav-item">
        <Link className={`nav-link ${isActiveLink('/admin')}`} to="/admin">
          <i className="fas fa-tachometer-alt me-2"></i>
          Dashboard
        </Link>
      </li>
      <li className="nav-item">
        <Link className={`nav-link ${isActiveLink('/admin/institutions')}`} to="/admin/institutions">
          <i className="fas fa-university me-2"></i>
          Institutions
        </Link>
      </li>
      <li className="nav-item">
        <Link className={`nav-link ${isActiveLink('/admin/companies')}`} to="/admin/companies">
          <i className="fas fa-building me-2"></i>
          Companies
        </Link>
      </li>
      <li className="nav-item">
        <Link className={`nav-link ${isActiveLink('/admin/reports')}`} to="/admin/reports">
          <i className="fas fa-chart-bar me-2"></i>
          Reports
        </Link>
      </li>
    </>
  )

  const StudentSidebar = () => (
    <>
      <li className="nav-item">
        <Link className={`nav-link ${isActiveLink('/student')}`} to="/student">
          <i className="fas fa-tachometer-alt me-2"></i>
          Dashboard
        </Link>
      </li>
      <li className="nav-item">
        <Link className={`nav-link ${isActiveLink('/student/applications')}`} to="/student/applications">
          <i className="fas fa-file-alt me-2"></i>
          My Applications
        </Link>
      </li>
      <li className="nav-item">
        <Link className={`nav-link ${isActiveLink('/student/transcripts')}`} to="/student/transcripts">
          <i className="fas fa-file-certificate me-2"></i>
          Transcripts
        </Link>
      </li>
      <li className="nav-item">
        <Link className={`nav-link ${isActiveLink('/student/jobs')}`} to="/student/jobs">
          <i className="fas fa-briefcase me-2"></i>
          Job Applications
        </Link>
      </li>
    </>
  )

  const InstituteSidebar = () => (
    <>
      <li className="nav-item">
        <Link className={`nav-link ${isActiveLink('/institute')}`} to="/institute">
          <i className="fas fa-tachometer-alt me-2"></i>
          Dashboard
        </Link>
      </li>
      <li className="nav-item">
        <Link className={`nav-link ${isActiveLink('/institute/faculties')}`} to="/institute/faculties">
          <i className="fas fa-sitemap me-2"></i>
          Faculties
        </Link>
      </li>
      <li className="nav-item">
        <Link className={`nav-link ${isActiveLink('/institute/courses')}`} to="/institute/courses">
          <i className="fas fa-book me-2"></i>
          Courses
        </Link>
      </li>
      <li className="nav-item">
        <Link className={`nav-link ${isActiveLink('/institute/applications')}`} to="/institute/applications">
          <i className="fas fa-users me-2"></i>
          Applications
        </Link>
      </li>
    </>
  )

  const CompanySidebar = () => (
    <>
      <li className="nav-item">
        <Link className={`nav-link ${isActiveLink('/company')}`} to="/company">
          <i className="fas fa-tachometer-alt me-2"></i>
          Dashboard
        </Link>
      </li>
      <li className="nav-item">
        <Link className={`nav-link ${isActiveLink('/company/jobs')}`} to="/company/jobs">
          <i className="fas fa-briefcase me-2"></i>
          Job Postings
        </Link>
      </li>
      <li className="nav-item">
        <Link className={`nav-link ${isActiveLink('/company/applicants')}`} to="/company/applicants">
          <i className="fas fa-user-tie me-2"></i>
          Applicants
        </Link>
      </li>
    </>
  )

  const renderSidebarContent = () => {
    switch (userRole) {
      case 'admin':
        return <AdminSidebar />
      case 'student':
        return <StudentSidebar />
      case 'institute':
        return <InstituteSidebar />
      case 'company':
        return <CompanySidebar />
      default:
        return null
    }
  }

  return (
    <div className={`sidebar bg-dark text-white ${isOpen ? 'open' : 'collapsed'}`}>
      <div className="sidebar-sticky">
        <ul className="nav flex-column">
          {renderSidebarContent()}
        </ul>
      </div>
    </div>
  )
}

export default Sidebar