import React, { useState } from 'react'
import Navbar from './Navbar'
import Sidebar from './Sidebar'
import { useAuth } from '../../context/AuthContext'

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { user } = useAuth()

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen)
  }

  return (
    <div className="layout-wrapper">
      <Navbar onToggleSidebar={toggleSidebar} />
      
      <div className="container-fluid">
        <div className="row">
          {user && (
            <div className={`sidebar-col ${sidebarOpen ? 'sidebar-open' : 'sidebar-collapsed'}`}>
              <Sidebar isOpen={sidebarOpen} />
            </div>
          )}
          
          <main className={`main-content ${user ? 'with-sidebar' : ''} ${sidebarOpen ? 'sidebar-open' : ''}`}>
            <div className="content-area">
              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}

export default Layout