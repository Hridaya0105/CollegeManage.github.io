import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import UserDetailsForm from './UserDetailsForm';

function StudentDashboard() {
  const navigate = useNavigate();
  const [activeTab] = useState('user'); // Removed setActiveTab to fix unused variable warning

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/');
  };

  return (
    <div className="container mt-3">
      <nav className="navbar navbar-light bg-light mb-4 px-3">
        <span className="navbar-brand">Welcome Student</span>
        <button className="btn btn-outline-danger" onClick={handleLogout}>
          Logout
        </button>
      </nav>

      <div className="row">
        {/* Left side cards */}
        <div className="col-md-8">
          <div className="row">
            <div className="col-md-4 mb-4">
              <div className="card shadow-sm h-100">
                <div className="card-body d-flex flex-column align-items-center justify-content-center">
                  <h5>📚 Courses</h5>
                  <button
                    className="btn btn-primary mt-3"
                    onClick={() => navigate('/courses')}
                  >
                    View Courses
                  </button>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="card shadow-sm h-100">
                <div className="card-body d-flex flex-column align-items-center justify-content-center">
                  <h5>📝 Marks</h5>
                  <button
                    className="btn btn-success mt-3"
                    onClick={() => navigate('/marks')}
                  >
                    View Marks
                  </button>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="card shadow-sm h-100">
                <div className="card-body d-flex flex-column align-items-center justify-content-center">
                  <h5>💰 Fees</h5>
                  <button
                    className="btn btn-warning mt-3"
                    onClick={() => navigate('/fees')}
                  >
                    View Fees
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right side User Tab */}
        <div className="col-md-4">
          <div className="card shadow-sm sticky-top" style={{ top: '20px' }}>
            <div className="card-header d-flex justify-content-between align-items-center">
              <h5 className="mb-0">User Details</h5>
            </div>
            <div className="card-body">
              {activeTab === 'user' && <UserDetailsForm />}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentDashboard;
