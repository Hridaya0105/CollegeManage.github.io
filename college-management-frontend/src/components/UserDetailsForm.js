import React, { useState } from 'react';

function UserDetailsForm() {
  // Initial empty state for user details
  const [userDetails, setUserDetails] = useState({
    name: '',
    email: '',
    role: '',
    phone: '',
    address: '',
  });

  const [submitted, setSubmitted] = useState(false);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserDetails(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you could save userDetails to localStorage or context if you want persistence
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div style={styles.container}>
        <h3>Thank you for submitting your details!</h3>
        <p><strong>Name:</strong> {userDetails.name}</p>
        <p><strong>Email:</strong> {userDetails.email}</p>
        <p><strong>Role:</strong> {userDetails.role}</p>
        <p><strong>Phone:</strong> {userDetails.phone}</p>
        <p><strong>Address:</strong> {userDetails.address}</p>
        <button style={styles.button} onClick={() => setSubmitted(false)}>
          Edit Details
        </button>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h3>User Details Form</h3>
      <form onSubmit={handleSubmit} style={styles.form}>
        <label style={styles.label}>
          Name:
          <input
            type="text"
            name="name"
            value={userDetails.name}
            onChange={handleChange}
            required
            style={styles.input}
          />
        </label>

        <label style={styles.label}>
          Email:
          <input
            type="email"
            name="email"
            value={userDetails.email}
            onChange={handleChange}
            required
            style={styles.input}
          />
        </label>

        <label style={styles.label}>
          Role:
          <select
            name="role"
            value={userDetails.role}
            onChange={handleChange}
            required
            style={styles.select}
          >
            <option value="">-- Select Role --</option>
            <option value="Student">Student</option>
            <option value="Faculty">Faculty</option>
          </select>
        </label>

        <label style={styles.label}>
          Phone:
          <input
            type="tel"
            name="phone"
            value={userDetails.phone}
            onChange={handleChange}
            placeholder="+91-XXXXXXXXXX"
            pattern="^\+?\d{10,15}$"
            style={styles.input}
          />
        </label>

        <label style={styles.label}>
          Address:
          <textarea
            name="address"
            value={userDetails.address}
            onChange={handleChange}
            rows="3"
            style={styles.textarea}
          />
        </label>

        <button type="submit" style={styles.button}>
          Submit
        </button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '400px',
    margin: '40px auto',
    padding: '20px',
    border: '1px solid #ccc',
    borderRadius: '8px',
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#f9f9f9',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
  },
  label: {
    marginBottom: '15px',
    fontWeight: 'bold',
  },
  input: {
    width: '100%',
    padding: '8px',
    marginTop: '5px',
    fontSize: '1rem',
    borderRadius: '4px',
    border: '1px solid #ccc',
  },
  select: {
    width: '100%',
    padding: '8px',
    marginTop: '5px',
    fontSize: '1rem',
    borderRadius: '4px',
    border: '1px solid #ccc',
  },
  textarea: {
    width: '100%',
    padding: '8px',
    marginTop: '5px',
    fontSize: '1rem',
    borderRadius: '4px',
    border: '1px solid #ccc',
  },
  button: {
    padding: '10px',
    backgroundColor: '#007bff',
    color: 'white',
    fontWeight: 'bold',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '1rem',
  },
};

export default UserDetailsForm;
