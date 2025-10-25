import React, { useState, useEffect } from 'react'
import { collection, getDocs, addDoc, query, where } from 'firebase/firestore'
import { db } from '../services/firebase'
import { useAuth } from '../context/AuthContext'

const CompanyDashboard = () => {
  const [jobs, setJobs] = useState([])
  const [applicants, setApplicants] = useState([])
  const [showAddJob, setShowAddJob] = useState(false)
  const [newJob, setNewJob] = useState({
    title: '',
    department: '',
    requirements: '',
    deadline: '',
    location: ''
  })
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()

  useEffect(() => {
    fetchCompanyData()
  }, [])

  const fetchCompanyData = async () => {
    try {
      // Fetch company's job postings
      const jobsQuery = query(
        collection(db, 'jobs'),
        where('companyId', '==', user.uid)
      )
      const jobsSnapshot = await getDocs(jobsQuery)
      const jobsData = jobsSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }))
      setJobs(jobsData)

      // Fetch applicants (this would be more complex in real implementation)
      const applicantsQuery = query(collection(db, 'applications'))
      const applicantsSnapshot = await getDocs(applicantsQuery)
      const applicantsData = applicantsSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }))
      setApplicants(applicantsData)
    } catch (error) {
      console.error('Error fetching company data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddJob = async (e) => {
    e.preventDefault()
    try {
      await addDoc(collection(db, 'jobs'), {
        ...newJob,
        companyId: user.uid,
        companyName: user.name,
        status: 'active',
        postedAt: new Date(),
        deadline: new Date(newJob.deadline)
      })
      setShowAddJob(false)
      setNewJob({ title: '', department: '', requirements: '', deadline: '', location: '' })
      fetchCompanyData() // Refresh data
      alert('Job posted successfully!')
    } catch (error) {
      alert('Error posting job: ' + error.message)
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
          <h2>Company Dashboard</h2>
          <p className="text-muted">Manage job postings and applicants</p>
        </div>
      </div>

      <div className="row mt-4">
        <div className="col-md-4">
          <div className="card bg-primary text-white">
            <div className="card-body">
              <h5 className="card-title">
                <i className="fas fa-briefcase me-2"></i>
                Active Jobs
              </h5>
              <h3 className="card-text">
                {jobs.filter(job => job.status === 'active').length}
              </h3>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card bg-success text-white">
            <div className="card-body">
              <h5 className="card-title">
                <i className="fas fa-users me-2"></i>
                Total Applicants
              </h5>
              <h3 className="card-text">{applicants.length}</h3>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card bg-info text-white">
            <div className="card-body">
              <h5 className="card-title">
                <i className="fas fa-eye me-2"></i>
                Profile Views
              </h5>
              <h3 className="card-text">1,234</h3>
            </div>
          </div>
        </div>
      </div>

      {/* Jobs Section */}
      <div className="row mt-4">
        <div className="col-12">
          <div className="card">
            <div className="card-header d-flex justify-content-between align-items-center">
              <h5>Job Postings</h5>
              <button 
                className="btn btn-primary btn-sm"
                onClick={() => setShowAddJob(true)}
              >
                <i className="fas fa-plus me-1"></i>
                Post Job
              </button>
            </div>
            <div className="card-body">
              {jobs.length === 0 ? (
                <p className="text-muted">No job postings yet.</p>
              ) : (
                <div className="table-responsive">
                  <table className="table table-striped">
                    <thead>
                      <tr>
                        <th>Job Title</th>
                        <th>Department</th>
                        <th>Location</th>
                        <th>Deadline</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {jobs.map(job => (
                        <tr key={job.id}>
                          <td>{job.title}</td>
                          <td>{job.department}</td>
                          <td>{job.location}</td>
                          <td>{job.deadline ? new Date(job.deadline).toLocaleDateString() : 'N/A'}</td>
                          <td>
                            <span className={`badge ${job.status === 'active' ? 'bg-success' : 'bg-secondary'}`}>
                              {job.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Add Job Modal */}
      {showAddJob && (
        <div className="modal show d-block" tabIndex="-1" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Post New Job</h5>
                <button 
                  type="button" 
                  className="btn-close"
                  onClick={() => setShowAddJob(false)}
                ></button>
              </div>
              <form onSubmit={handleAddJob}>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">Job Title</label>
                    <input
                      type="text"
                      className="form-control"
                      value={newJob.title}
                      onChange={(e) => setNewJob({...newJob, title: e.target.value})}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Department</label>
                    <input
                      type="text"
                      className="form-control"
                      value={newJob.department}
                      onChange={(e) => setNewJob({...newJob, department: e.target.value})}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Location</label>
                    <input
                      type="text"
                      className="form-control"
                      value={newJob.location}
                      onChange={(e) => setNewJob({...newJob, location: e.target.value})}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Requirements</label>
                    <textarea
                      className="form-control"
                      rows="3"
                      placeholder="Job requirements and qualifications..."
                      value={newJob.requirements}
                      onChange={(e) => setNewJob({...newJob, requirements: e.target.value})}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Application Deadline</label>
                    <input
                      type="date"
                      className="form-control"
                      value={newJob.deadline}
                      onChange={(e) => setNewJob({...newJob, deadline: e.target.value})}
                      required
                    />
                  </div>
                </div>
                <div className="modal-footer">
                  <button 
                    type="button" 
                    className="btn btn-secondary"
                    onClick={() => setShowAddJob(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Post Job
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default CompanyDashboard