import React, { useState } from 'react';

function Fees() {
  // Sample hardcoded fees data
  const [fees] = useState([
    {
      id: 1,
      student_name: "John Doe",
      fee_type: "Tuition Fee",
      amount_paid: 50000,
      total_amount: 60000,
      due_date: "2025-09-30",
    },
    {
      id: 2,
      student_name: "Jane Smith",
      fee_type: "Library Fee",
      amount_paid: 3000,
      total_amount: 3000,
      due_date: "2025-09-30",
    },
    {
      id: 3,
      student_name: "Alice Johnson",
      fee_type: "Hostel Fee",
      amount_paid: 20000,
      total_amount: 25000,
      due_date: "2025-09-30",
    },
  ]);

  return (
    <div className="container mt-4">
      <h3>💰 Student Fees</h3>
      {fees.length === 0 ? (
        <p>No fees data found.</p>
      ) : (
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>ID</th>
              <th>Student</th>
              <th>Fee Type</th>
              <th>Amount Paid</th>
              <th>Total Amount</th>
              <th>Due Date</th>
              <th>Balance</th>
            </tr>
          </thead>
          <tbody>
            {fees.map(fee => (
              <tr key={fee.id}>
                <td>{fee.id}</td>
                <td>{fee.student_name}</td>
                <td>{fee.fee_type}</td>
                <td>₹{fee.amount_paid.toLocaleString()}</td>
                <td>₹{fee.total_amount.toLocaleString()}</td>
                <td>{fee.due_date}</td>
                <td>₹{(fee.total_amount - fee.amount_paid).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Fees;
