import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student'); // default role
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false); // optional loading state
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage('');
    setIsLoading(true);
    try {
      const response = await axios.post('http://localhost:8080/api/auth/register', {
        email,
        password,
        role,
      });
      setMessage(response.data);
      if (response.data === 'User registered successfully!') {
        setTimeout(() => navigate('/'), 1500); // redirect to login after 1.5 seconds
      }
    } catch (error) {
      if (error.response && error.response.data) {
        setMessage(error.response.data);
      } else {
        setMessage('Registration failed. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="card p-4" style={{ maxWidth: '400px', margin: 'auto' }}>
      <h3 className="text-center mb-4">Register</h3>
      <form onSubmit={handleRegister}>
        <input
          type="email"
          className="form-control mb-3"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          disabled={isLoading}
        />
        <input
          type="password"
          className="form-control mb-3"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          disabled={isLoading}
        />
        <div className="mb-3">
          <label className="form-label">Role</label>
          <select
            className="form-control"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            disabled={isLoading}
          >
            <option value="student">Student</option>
            <option value="faculty">Faculty</option>
          </select>
        </div>
        <button
          className="btn btn-success w-100"
          type="submit"
          disabled={isLoading}
        >
          {isLoading ? 'Registering...' : 'Register'}
        </button>
      </form>
      {message && (
        <p
          className={`mt-3 text-center ${
            message.includes('successfully') ? 'text-success' : 'text-danger'
          }`}
        >
          {message}
        </p>
      )}
      <p className="text-center mt-2">
        Already have an account?{' '}
        <button
          className="btn btn-link p-0"
          onClick={() => navigate('/')}
          disabled={isLoading}
        >
          Login here
        </button>
      </p>
    </div>
  );
}

export default Register;
