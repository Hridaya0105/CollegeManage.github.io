import React, { useState } from 'react';

function Marks() {
  // Sample hardcoded marks data
  const [marks] = useState([
    {
      id: 1,
      student_name: "John Doe",
      subject: "Math",
      marks_obtained: 85,
      total_marks: 100,
    },
    {
      id: 2,
      student_name: "Jane Smith",
      subject: "Physics",
      marks_obtained: 90,
      total_marks: 100,
    },
    {
      id: 3,
      student_name: "Alice Johnson",
      subject: "Chemistry",
      marks_obtained: 78,
      total_marks: 100,
    },
  ]);

  return (
    <div className="container mt-4">
      <h3>📈 Student Marks</h3>
      {marks.length === 0 ? (
        <p>No marks found.</p>
      ) : (
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>ID</th>
              <th>Student</th>
              <th>Subject</th>
              <th>Marks Obtained</th>
              <th>Total Marks</th>
              <th>Percentage</th>
            </tr>
          </thead>
          <tbody>
            {marks.map(mark => (
              <tr key={mark.id}>
                <td>{mark.id}</td>
                <td>{mark.student_name}</td>
                <td>{mark.subject}</td>
                <td>{mark.marks_obtained}</td>
                <td>{mark.total_marks}</td>
                <td>{((mark.marks_obtained / mark.total_marks) * 100).toFixed(2)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Marks;
