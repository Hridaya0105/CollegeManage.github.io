import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import FacultyDashboard from './components/FacultyDashboard';
import StudentDashboard from './components/StudentDashboard';
import Courses from './components/Courses';
import Marks from './components/Mark';
import Fees from './components/Fees';
import 'bootstrap/dist/css/bootstrap.min.css';


function App() {
  return (
    <Router>
      <div className="container mt-5">
        <h2 className="text-center mb-4"> College Management System</h2>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/faculty-dashboard" element={<FacultyDashboard />} />
          <Route path="/student-dashboard" element={<StudentDashboard />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/marks" element={<Marks />} />
          <Route path="/fees" element={<Fees />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
