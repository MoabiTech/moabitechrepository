import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Home = () => {
  const { user } = useAuth()

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section bg-primary text-white py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h1 className="display-4 fw-bold mb-4">
                Career Guidance & Employment Platform
              </h1>
              <p className="lead mb-4">
                Discover higher learning institutions in Lesotho, apply for courses, 
                and kickstart your career with seamless employment integration.
              </p>
              {!user && (
                <div className="d-flex gap-3">
                  <Link to="/register" className="btn btn-light btn-lg px-4">
                    Get Started
                  </Link>
                  <Link to="/login" className="btn btn-outline-light btn-lg px-4">
                    Login
                  </Link>
                </div>
              )}
            </div>
            <div className="col-lg-6">
              <div className="text-center">
                <i className="fas fa-graduation-cap display-1 opacity-75"></i>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section py-5">
        <div className="container">
          <div className="row text-center mb-5">
            <div className="col-12">
              <h2 className="fw-bold mb-3">How It Works</h2>
              <p className="text-muted">Streamlining education and career pathways in Lesotho</p>
            </div>
          </div>
          
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center p-4">
                  <div className="feature-icon bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                       style={{width: '80px', height: '80px'}}>
                    <i className="fas fa-search fa-2x"></i>
                  </div>
                  <h5 className="card-title">Discover Institutions</h5>
                  <p className="card-text text-muted">
                    Explore higher learning institutions in Lesotho and their course offerings
                  </p>
                </div>
              </div>
            </div>
            
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center p-4">
                  <div className="feature-icon bg-success text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                       style={{width: '80px', height: '80px'}}>
                    <i className="fas fa-file-alt fa-2x"></i>
                  </div>
                  <h5 className="card-title">Apply Online</h5>
                  <p className="card-text text-muted">
                    Submit applications to your preferred institutions and courses
                  </p>
                </div>
              </div>
            </div>
            
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center p-4">
                  <div className="feature-icon bg-info text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                       style={{width: '80px', height: '80px'}}>
                    <i className="fas fa-briefcase fa-2x"></i>
                  </div>
                  <h5 className="card-title">Career Placement</h5>
                  <p className="card-text text-muted">
                    Connect with employers and find job opportunities after graduation
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section bg-light py-5">
        <div className="container">
          <div className="row text-center">
            <div className="col-md-3">
              <h3 className="fw-bold text-primary">50+</h3>
              <p className="text-muted">Institutions</p>
            </div>
            <div className="col-md-3">
              <h3 className="fw-bold text-primary">200+</h3>
              <p className="text-muted">Courses</p>
            </div>
            <div className="col-md-3">
              <h3 className="fw-bold text-primary">100+</h3>
              <p className="text-muted">Partner Companies</p>
            </div>
            <div className="col-md-3">
              <h3 className="fw-bold text-primary">5000+</h3>
              <p className="text-muted">Students Placed</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section py-5 bg-dark text-white">
        <div className="container text-center">
          <h2 className="fw-bold mb-3">Ready to Start Your Journey?</h2>
          <p className="lead mb-4">
            Join thousands of students and professionals using our platform
          </p>
          {!user && (
            <Link to="/register" className="btn btn-primary btn-lg px-5">
              Create Account
            </Link>
          )}
        </div>
      </section>
    </div>
  )
}

export default Home