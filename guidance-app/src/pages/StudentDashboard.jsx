import React, { useState, useEffect } from 'react'
import { collection, getDocs, addDoc, query, where } from 'firebase/firestore'
import { db } from '../services/firebase'
import { useAuth } from '../context/AuthContext'

const StudentDashboard = () => {
  const [applications, setApplications] = useState([])
  const [courses, setCourses] = useState([])
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      // Fetch student applications
      const appsQuery = query(
        collection(db, 'applications'),
        where('studentId', '==', user.uid)
      )
      const appsSnapshot = await getDocs(appsQuery)
      const appsData = appsSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }))
      setApplications(appsData)

      // Fetch available courses
      const coursesQuery = query(collection(db, 'courses'))
      const coursesSnapshot = await getDocs(coursesQuery)
      const coursesData = coursesSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }))
      setCourses(coursesData)

      // Fetch available jobs
      const jobsQuery = query(
        collection(db, 'jobs'),
        where('status', '==', 'active')
      )
      const jobsSnapshot = await getDocs(jobsQuery)
      const jobsData = jobsSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }))
      setJobs(jobsData)
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const applyForCourse = async (courseId) => {
    try {
      // Check if already applied to 2 courses from same institution
      const course = courses.find(c => c.id === courseId)
      const institutionCourses = applications.filter(app => 
        app.institutionId === course?.institutionId
      )
      
      if (institutionCourses.length >= 2) {
        alert('You can only apply for maximum 2 courses per institution')
        return
      }

      await addDoc(collection(db, 'applications'), {
        studentId: user.uid,
        courseId: courseId,
        institutionId: course?.institutionId,
        status: 'pending',
        appliedAt: new Date()
      })

      alert('Application submitted successfully!')
      fetchData() // Refresh data
    } catch (error) {
      alert('Error applying for course: ' + error.message)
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
          <h2>Student Dashboard</h2>
          <p className="text-muted">Welcome to your career guidance portal</p>
        </div>
      </div>

      <div className="row mt-4">
        <div className="col-md-4">
          <div className="card bg-primary text-white">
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
          <div className="card bg-success text-white">
            <div className="card-body">
              <h5 className="card-title">
                <i className="fas fa-check-circle me-2"></i>
                Admitted
              </h5>
              <h3 className="card-text">
                {applications.filter(app => app.status === 'admitted').length}
              </h3>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card bg-info text-white">
            <div className="card-body">
              <h5 className="card-title">
                <i className="fas fa-briefcase me-2"></i>
                Jobs Available
              </h5>
              <h3 className="card-text">{jobs.length}</h3>
            </div>
          </div>
        </div>
      </div>

      <div className="row mt-4">
        <div className="col-md-6">
          <div className="card">
            <div className="card-header">
              <h5>Available Courses</h5>
            </div>
            <div className="card-body">
              <div className="list-group">
                {courses.slice(0, 5).map(course => (
                  <div key={course.id} className="list-group-item">
                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <h6 className="mb-1">{course.name}</h6>
                        <small className="text-muted">{course.institutionName}</small>
                      </div>
                      <button
                        className="btn btn-sm btn-primary"
                        onClick={() => applyForCourse(course.id)}
                        disabled={applications.some(app => app.courseId === course.id)}
                      >
                        {applications.some(app => app.courseId === course.id) ? 'Applied' : 'Apply'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card">
            <div className="card-header">
              <h5>Recent Job Opportunities</h5>
            </div>
            <div className="card-body">
              <div className="list-group">
                {jobs.slice(0, 5).map(job => (
                  <div key={job.id} className="list-group-item">
                    <h6 className="mb-1">{job.title}</h6>
                    <small className="text-muted">{job.companyName}</small>
                    <br />
                    <small>Deadline: {job.deadline?.toDate?.() ? new Date(job.deadline.toDate()).toLocaleDateString() : 'N/A'}</small>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StudentDashboard