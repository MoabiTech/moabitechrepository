import React, { useState, useEffect } from 'react'
import { collection, getDocs, addDoc, query, where } from 'firebase/firestore'
import { db } from '../services/firebase'
import { useAuth } from '../context/AuthContext'

const InstituteDashboard = () => {
  const [courses, setCourses] = useState([])
  const [applications, setApplications] = useState([])
  const [showAddCourse, setShowAddCourse] = useState(false)
  const [newCourse, setNewCourse] = useState({
    name: '',
    duration: '',
    requirements: '',
    capacity: ''
  })
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()

  useEffect(() => {
    fetchInstituteData()
  }, [])

  const fetchInstituteData = async () => {
    try {
      // Fetch courses for this institution
      const coursesQuery = query(
        collection(db, 'courses'),
        where('institutionId', '==', user.uid)
      )
      const coursesSnapshot = await getDocs(coursesQuery)
      const coursesData = coursesSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }))
      setCourses(coursesData)

      // Fetch applications for this institution's courses
      const applicationsQuery = query(
        collection(db, 'applications'),
        where('institutionId', '==', user.uid)
      )
      const appsSnapshot = await getDocs(applicationsQuery)
      const appsData = appsSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }))
      setApplications(appsData)
    } catch (error) {
      console.error('Error fetching institute data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddCourse = async (e) => {
    e.preventDefault()
    try {
      await addDoc(collection(db, 'courses'), {
        ...newCourse,
        institutionId: user.uid,
        institutionName: user.name,
        createdAt: new Date()
      })
      setShowAddCourse(false)
      setNewCourse({ name: '', duration: '', requirements: '', capacity: '' })
      fetchInstituteData() // Refresh data
      alert('Course added successfully!')
    } catch (error) {
      alert('Error adding course: ' + error.message)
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
          <h2>Institute Dashboard</h2>
          <p className="text-muted">Manage your institution's courses and applications</p>
        </div>
      </div>

      <div className="row mt-4">
        <div className="col-md-4">
          <div className="card bg-primary text-white">
            <div className="card-body">
              <h5 className="card-title">
                <i className="fas fa-book me-2"></i>
                Total Courses
              </h5>
              <h3 className="card-text">{courses.length}</h3>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card bg-success text-white">
            <div className="card-body">
              <h5 className="card-title">
                <i className="fas fa-file-alt me-2"></i>
                Applications
              </h5>
              <h3 className="card-text">{applications.length}</h3>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card bg-info text-white">
            <div className="card-body">
              <h5 className="card-title">
                <i className="fas fa-users me-2"></i>
                Admitted Students
              </h5>
              <h3 className="card-text">
                {applications.filter(app => app.status === 'admitted').length}
              </h3>
            </div>
          </div>
        </div>
      </div>

      {/* Courses Section */}
      <div className="row mt-4">
        <div className="col-12">
          <div className="card">
            <div className="card-header d-flex justify-content-between align-items-center">
              <h5>Your Courses</h5>
              <button 
                className="btn btn-primary btn-sm"
                onClick={() => setShowAddCourse(true)}
              >
                <i className="fas fa-plus me-1"></i>
                Add Course
              </button>
            </div>
            <div className="card-body">
              {courses.length === 0 ? (
                <p className="text-muted">No courses added yet.</p>
              ) : (
                <div className="table-responsive">
                  <table className="table table-striped">
                    <thead>
                      <tr>
                        <th>Course Name</th>
                        <th>Duration</th>
                        <th>Capacity</th>
                        <th>Applications</th>
                      </tr>
                    </thead>
                    <tbody>
                      {courses.map(course => (
                        <tr key={course.id}>
                          <td>{course.name}</td>
                          <td>{course.duration}</td>
                          <td>{course.capacity}</td>
                          <td>
                            {applications.filter(app => app.courseId === course.id).length}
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

      {/* Add Course Modal */}
      {showAddCourse && (
        <div className="modal show d-block" tabIndex="-1" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Add New Course</h5>
                <button 
                  type="button" 
                  className="btn-close"
                  onClick={() => setShowAddCourse(false)}
                ></button>
              </div>
              <form onSubmit={handleAddCourse}>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">Course Name</label>
                    <input
                      type="text"
                      className="form-control"
                      value={newCourse.name}
                      onChange={(e) => setNewCourse({...newCourse, name: e.target.value})}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Duration</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g., 4 years"
                      value={newCourse.duration}
                      onChange={(e) => setNewCourse({...newCourse, duration: e.target.value})}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Requirements</label>
                    <textarea
                      className="form-control"
                      rows="3"
                      placeholder="Entry requirements..."
                      value={newCourse.requirements}
                      onChange={(e) => setNewCourse({...newCourse, requirements: e.target.value})}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Capacity</label>
                    <input
                      type="number"
                      className="form-control"
                      value={newCourse.capacity}
                      onChange={(e) => setNewCourse({...newCourse, capacity: e.target.value})}
                      required
                    />
                  </div>
                </div>
                <div className="modal-footer">
                  <button 
                    type="button" 
                    className="btn btn-secondary"
                    onClick={() => setShowAddCourse(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Add Course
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

export default InstituteDashboard