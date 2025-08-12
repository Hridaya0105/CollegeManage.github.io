import React from 'react';
import { useNavigate } from 'react-router-dom';

function FacultyDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/');
  };

  return (
    <div>
      <nav className="navbar navbar-light bg-light mb-4 px-3">
        <span className="navbar-brand">Welcome Faculty</span>
        <button className="btn btn-outline-danger" onClick={handleLogout}>
          Logout
        </button>
      </nav>
      <div className="row">
        <div className="col-md-4 mb-4">
          <div className="card shadow-sm h-100">
            <div className="card-body d-flex flex-column align-items-center justify-content-center">
              <h5>📚 Manage Courses</h5>
              <button
                className="btn btn-primary mt-3"
                onClick={() => navigate('/courses')}
              >
                Manage Courses
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="card shadow-sm h-100">
            <div className="card-body d-flex flex-column align-items-center justify-content-center">
              <h5>📝 Manage Marks</h5>
              <button
                className="btn btn-success mt-3"
                onClick={() => navigate('/marks')}
              >
                Manage Marks
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="card shadow-sm h-100">
            <div className="card-body d-flex flex-column align-items-center justify-content-center">
              <h5>💰 Manage Fees</h5>
              <button
                className="btn btn-warning mt-3"
                onClick={() => navigate('/fees')}
              >
                Manage Fees
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FacultyDashboard;
