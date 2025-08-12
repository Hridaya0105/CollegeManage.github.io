import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('');  // new state for role
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage('');

    if (!role) {
      setMessage('Please select a role.');
      return;
    }

    try {
      const response = await axios.post('http://localhost:8080/api/auth/login', {
        email,
        password,
        role,  // send role to backend
      });

      console.log("Login response data:", response.data);

      if (response.data && response.data.token && response.data.roles) {
        let rolesData = response.data.roles;

        if (!Array.isArray(rolesData)) {
          rolesData = [rolesData];
        }

        const rolesNormalized = rolesData.map(r => String(r).toUpperCase().replace(/^ROLE_/, ''));

        // Pick userRole from selected or returned roles
        const userRole = rolesNormalized.includes('FACULTY') ? 'FACULTY' :
                         rolesNormalized.includes('STUDENT') ? 'STUDENT' :
                         rolesNormalized[0];  // fallback

        localStorage.setItem('role', userRole);
        localStorage.setItem('token', response.data.token);

        setMessage('Login successful!');

        if (userRole === 'FACULTY') {
          navigate('/faculty-dashboard');
        } else if (userRole === 'STUDENT') {
          navigate('/student-dashboard');
        } else {
          navigate('/'); // default fallback
        }
      } else {
        setMessage('Login failed: invalid server response.');
      }
    } catch (error) {
      if (error.response && error.response.data) {
        setMessage(error.response.data);
      } else {
        setMessage('Login failed. Please check your connection and try again.');
      }
    }
  };

  return (
    <div className="card p-4">
      <h3 className="text-center">Login</h3>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          className="form-control mb-3"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          className="form-control mb-3"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        {/* Role dropdown */}
        <select
          className="form-control mb-3"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          required
        >
          <option value="" disabled>
            Select Role
          </option>
          <option value="STUDENT">Student</option>
          <option value="FACULTY">Faculty</option>
        </select>

        <button className="btn btn-primary w-100" type="submit">
          Login
        </button>
      </form>
      {message && <p className="mt-3 text-center text-danger">{message}</p>}
      <p className="text-center">
        Don't have an account?{' '}
        <button className="btn btn-link p-0" onClick={() => navigate('/register')}>
          Register here
        </button>
      </p>
    </div>
  );
}

export default Login;
