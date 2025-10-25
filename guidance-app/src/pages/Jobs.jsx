import React from 'react'
import { Link } from 'react-router-dom'

const Jobs = () => {
  const featuredJobs = [
    {
      id: 1,
      title: 'Software Developer',
      company: 'Tech Solutions Lesotho',
      location: 'Maseru',
      type: 'Full-time',
      salary: 'M15,000 - M20,000',
      deadline: '2024-03-15'
    },
    {
      id: 2,
      title: 'Marketing Manager',
      company: 'ABC Corporation',
      location: 'Maseru',
      type: 'Full-time',
      salary: 'M12,000 - M18,000',
      deadline: '2024-03-20'
    },
    {
      id: 3,
      title: 'Registered Nurse',
      company: 'Queen Elizabeth Hospital',
      location: 'Maseru',
      type: 'Full-time',
      salary: 'M10,000 - M15,000',
      deadline: '2024-03-25'
    }
  ]

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-12">
          <h2>Job Opportunities</h2>
          <p className="text-muted">Find your dream job with our partner companies</p>
        </div>
      </div>

      <div className="row mt-4">
        <div className="col-md-8">
          <div className="row g-4">
            {featuredJobs.map(job => (
              <div key={job.id} className="col-12">
                <div className="card h-100">
                  <div className="card-body">
                    <h5 className="card-title">{job.title}</h5>
                    <h6 className="card-subtitle mb-2 text-muted">{job.company}</h6>
                    <p className="card-text">
                      <strong>Location:</strong> {job.location}<br/>
                      <strong>Type:</strong> {job.type}<br/>
                      <strong>Salary:</strong> {job.salary}<br/>
                      <strong>Application Deadline:</strong> {new Date(job.deadline).toLocaleDateString()}
                    </p>
                    <div className="d-flex gap-2">
                      <Link to="/register" className="btn btn-primary btn-sm">
                        Apply Now
                      </Link>
                      <button className="btn btn-outline-secondary btn-sm">
                        Save Job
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
              <h6>Filter Jobs</h6>
            </div>
            <div className="card-body">
              <div className="mb-3">
                <label className="form-label">Job Type</label>
                <select className="form-select">
                  <option>All Types</option>
                  <option>Full-time</option>
                  <option>Part-time</option>
                  <option>Contract</option>
                  <option>Internship</option>
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label">Location</label>
                <select className="form-select">
                  <option>All Locations</option>
                  <option>Maseru</option>
                  <option>Leribe</option>
                  <option>Mafeteng</option>
                  <option>Butha-Buthe</option>
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label">Industry</label>
                <select className="form-select">
                  <option>All Industries</option>
                  <option>Technology</option>
                  <option>Healthcare</option>
                  <option>Education</option>
                  <option>Business</option>
                </select>
              </div>
              <button className="btn btn-primary w-100">Apply Filters</button>
            </div>
          </div>

          <div className="card mt-4">
            <div className="card-body text-center">
              <h6>Looking for Talent?</h6>
              <p className="text-muted small mb-3">
                Register your company to post job opportunities
              </p>
              <Link to="/register" className="btn btn-success w-100">
                Register Company
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Jobs