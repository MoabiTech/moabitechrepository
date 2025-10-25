import React from 'react'
import { Link } from 'react-router-dom'

const Courses = () => {
  const featuredCourses = [
    {
      id: 1,
      name: 'Computer Science',
      institution: 'National University of Lesotho',
      duration: '4 years',
      requirements: 'Mathematics and Physical Science'
    },
    {
      id: 2,
      name: 'Business Administration',
      institution: 'Limkokwing University',
      duration: '3 years',
      requirements: 'Mathematics and English'
    },
    {
      id: 3,
      name: 'Nursing',
      institution: 'Lesotho Health Training College',
      duration: '4 years',
      requirements: 'Biology and Physical Science'
    }
  ]

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-12">
          <h2>Available Courses</h2>
          <p className="text-muted">Discover courses from higher learning institutions in Lesotho</p>
        </div>
      </div>

      <div className="row mt-4">
        <div className="col-md-8">
          <div className="row g-4">
            {featuredCourses.map(course => (
              <div key={course.id} className="col-12">
                <div className="card h-100">
                  <div className="card-body">
                    <h5 className="card-title">{course.name}</h5>
                    <h6 className="card-subtitle mb-2 text-muted">{course.institution}</h6>
                    <p className="card-text">
                      <strong>Duration:</strong> {course.duration}<br/>
                      <strong>Requirements:</strong> {course.requirements}
                    </p>
                    <div className="d-flex gap-2">
                      <Link to="/register" className="btn btn-primary btn-sm">
                        Apply Now
                      </Link>
                      <button className="btn btn-outline-secondary btn-sm">
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="col-md-4">
          <div className="card">
            <div className="card-header">
              <h6>Filter Courses</h6>
            </div>
            <div className="card-body">
              <div className="mb-3">
                <label className="form-label">Institution</label>
                <select className="form-select">
                  <option>All Institutions</option>
                  <option>National University of Lesotho</option>
                  <option>Limkokwing University</option>
                  <option>Lesotho Health Training College</option>
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label">Field of Study</label>
                <select className="form-select">
                  <option>All Fields</option>
                  <option>Computer Science</option>
                  <option>Business</option>
                  <option>Health Sciences</option>
                  <option>Engineering</option>
                </select>
              </div>
              <button className="btn btn-primary w-100">Apply Filters</button>
            </div>
          </div>

          <div className="card mt-4">
            <div className="card-body text-center">
              <h6>Ready to Apply?</h6>
              <p className="text-muted small mb-3">
                Create an account to start your application process
              </p>
              <Link to="/register" className="btn btn-success w-100">
                Create Account
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Courses