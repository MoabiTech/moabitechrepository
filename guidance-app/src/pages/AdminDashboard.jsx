import React, { useState, useEffect } from 'react'
import { collection, getDocs, doc, updateDoc, deleteDoc } from 'firebase/firestore'
import { db } from '../services/firebase'

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    institutions: 0,
    students: 0,
    companies: 0,
    applications: 0
  })
  const [pendingCompanies, setPendingCompanies] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      // Fetch institutions
      const institutionsSnapshot = await getDocs(collection(db, 'institutions'))
      
      // Fetch users by role
      const usersSnapshot = await getDocs(collection(db, 'users'))
      const students = usersSnapshot.docs.filter(doc => doc.data().role === 'student')
      const companies = usersSnapshot.docs.filter(doc => doc.data().role === 'company')
      const pendingCompanies = companies.filter(doc => !doc.data().approved)

      // Fetch applications
      const applicationsSnapshot = await getDocs(collection(db, 'applications'))

      setStats({
        institutions: institutionsSnapshot.size,
        students: students.length,
        companies: companies.length,
        applications: applicationsSnapshot.size
      })

      setPendingCompanies(pendingCompanies.map(doc => ({
        id: doc.id,
        ...doc.data()
      })))
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const approveCompany = async (companyId) => {
    try {
      await updateDoc(doc(db, 'users', companyId), {
        approved: true,
        approvedAt: new Date()
      })
      setPendingCompanies(pendingCompanies.filter(company => company.id !== companyId))
      alert('Company approved successfully!')
    } catch (error) {
      alert('Error approving company: ' + error.message)
    }
  }

  const rejectCompany = async (companyId) => {
    try {
      await deleteDoc(doc(db, 'users', companyId))
      setPendingCompanies(pendingCompanies.filter(company => company.id !== companyId))
      alert('Company rejected and removed!')
    } catch (error) {
      alert('Error rejecting company: ' + error.message)
    }
  }

  if (loading) {
    return (
      <div className="container mt-4">
        <div className="text-center">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container-fluid mt-4">
      <div className="row">
        <div className="col-12">
          <h2>Admin Dashboard</h2>
          <p className="text-muted">System overview and management</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="row mt-4">
        <div className="col-md-3">
          <div className="card bg-primary text-white">
            <div className="card-body">
              <h5 className="card-title">
                <i className="fas fa-university me-2"></i>
                Institutions
              </h5>
              <h3 className="card-text">{stats.institutions}</h3>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card bg-success text-white">
            <div className="card-body">
              <h5 className="card-title">
                <i className="fas fa-users me-2"></i>
                Students
              </h5>
              <h3 className="card-text">{stats.students}</h3>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card bg-info text-white">
            <div className="card-body">
              <h5 className="card-title">
                <i className="fas fa-building me-2"></i>
                Companies
              </h5>
              <h3 className="card-text">{stats.companies}</h3>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card bg-warning text-white">
            <div className="card-body">
              <h5 className="card-title">
                <i className="fas fa-file-alt me-2"></i>
                Applications
              </h5>
              <h3 className="card-text">{stats.applications}</h3>
            </div>
          </div>
        </div>
      </div>

      {/* Pending Companies Approval */}
      {pendingCompanies.length > 0 && (
        <div className="row mt-4">
          <div className="col-12">
            <div className="card">
              <div className="card-header bg-warning">
                <h5 className="mb-0">
                  <i className="fas fa-clock me-2"></i>
                  Pending Company Approvals ({pendingCompanies.length})
                </h5>
              </div>
              <div className="card-body">
                <div className="table-responsive">
                  <table className="table table-striped">
                    <thead>
                      <tr>
                        <th>Company Name</th>
                        <th>Email</th>
                        <th>Industry</th>
                        <th>Registration Date</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {pendingCompanies.map(company => (
                        <tr key={company.id}>
                          <td>{company.name}</td>
                          <td>{company.email}</td>
                          <td>{company.industry}</td>
                          <td>{company.createdAt?.toDate ? new Date(company.createdAt.toDate()).toLocaleDateString() : 'N/A'}</td>
                          <td>
                            <button
                              className="btn btn-success btn-sm me-2"
                              onClick={() => approveCompany(company.id)}
                            >
                              <i className="fas fa-check me-1"></i>
                              Approve
                            </button>
                            <button
                              className="btn btn-danger btn-sm"
                              onClick={() => rejectCompany(company.id)}
                            >
                              <i className="fas fa-times me-1"></i>
                              Reject
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="row mt-4">
        <div className="col-12">
          <div className="card">
            <div className="card-header">
              <h5>Quick Actions</h5>
            </div>
            <div className="card-body">
              <div className="d-flex gap-3 flex-wrap">
                <button className="btn btn-primary">
                  <i className="fas fa-plus me-2"></i>
                  Add Institution
                </button>
                <button className="btn btn-success">
                  <i className="fas fa-chart-bar me-2"></i>
                  View Reports
                </button>
                <button className="btn btn-info">
                  <i className="fas fa-cog me-2"></i>
                  System Settings
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard