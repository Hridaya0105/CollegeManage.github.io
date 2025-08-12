import React, { useEffect, useState } from 'react';
import api from '../api/axiosConfig';

function Courses() {
  const [courses, setCourses] = useState([]);
  const [newCourse, setNewCourse] = useState({ name: '', code: '', instructor: '' });
  const [editMode, setEditMode] = useState(false);
  const [editCourseId, setEditCourseId] = useState(null);
  const [role, setRole] = useState('');

  useEffect(() => {
    const savedRole = (localStorage.getItem('role') || '').toUpperCase();
    setRole(savedRole);
    fetchCourses();
  }, []);

  const fetchCourses = () => {
    api.get('/courses')
      .then(res => setCourses(res.data))
      .catch(err => console.error("Error fetching courses:", err));
  };

  const handleInputChange = (e) => {
    setNewCourse({ ...newCourse, [e.target.name]: e.target.value });
  };

  const handleAddCourse = () => {
    if (!newCourse.name || !newCourse.code || !newCourse.instructor) return;
    api.post('/courses', newCourse)
      .then(res => {
        setCourses([...courses, res.data]);
        setNewCourse({ name: '', code: '', instructor: '' });
      })
      .catch(err => console.error("Error adding course:", err));
  };

  const handleEdit = (course) => {
    setEditMode(true);
    setEditCourseId(course.id);
    setNewCourse({ name: course.name, code: course.code, instructor: course.instructor });
  };

  const handleUpdateCourse = () => {
    if (!editCourseId) return;
    api.put(`/courses/${editCourseId}`, newCourse)
      .then(res => {
        const updatedCourses = courses.map(course =>
          course.id === editCourseId ? res.data : course
        );
        setCourses(updatedCourses);
        setEditMode(false);
        setNewCourse({ name: '', code: '', instructor: '' });
        setEditCourseId(null);
      })
      .catch(err => console.error("Error updating course:", err));
  };

  const handleDelete = (id) => {
    api.delete(`/courses/${id}`)
      .then(() => {
        setCourses(courses.filter(course => course.id !== id));
      })
      .catch(err => console.error("Error deleting course:", err));
  };

  return (
    <div className="container mt-4">
      <h3 className="mb-4">📚 Course Management</h3>

      {/* Show add/edit form ONLY if faculty */}
      {role === 'FACULTY' && (
        <div className="card mb-4 p-3">
          <h5>{editMode ? '✏️ Edit Course' : '➕ Add New Course'}</h5>
          <div className="row">
            <div className="col-md-3 mb-2">
              <input
                type="text"
                name="name"
                className="form-control"
                placeholder="Course Name"
                value={newCourse.name}
                onChange={handleInputChange}
              />
            </div>
            <div className="col-md-3 mb-2">
              <input
                type="text"
                name="code"
                className="form-control"
                placeholder="Course Code"
                value={newCourse.code}
                onChange={handleInputChange}
              />
            </div>
            <div className="col-md-3 mb-2">
              <input
                type="text"
                name="instructor"
                className="form-control"
                placeholder="Instructor"
                value={newCourse.instructor}
                onChange={handleInputChange}
              />
            </div>
            <div className="col-md-3 mb-2">
              <button
                className={`btn w-100 ${editMode ? 'btn-success' : 'btn-primary'}`}
                onClick={editMode ? handleUpdateCourse : handleAddCourse}
              >
                {editMode ? 'Update' : 'Add'}
              </button>
            </div>
          </div>
        </div>
      )}

      {courses.length === 0 ? (
        <p>No courses available.</p>
      ) : (
        <table className="table table-bordered">
          <thead className="table-light">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Code</th>
              <th>Instructor</th>
              {/* Show Actions column only if faculty */}
              {role === 'FACULTY' && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {courses.map(course => (
              <tr key={course.id}>
                <td>{course.id}</td>
                <td>{course.name}</td>
                <td>{course.code}</td>
                <td>{course.instructor}</td>
                {/* Show buttons only if faculty */}
                {role === 'FACULTY' && (
                  <td>
                    <button
                      className="btn btn-sm btn-warning me-2"
                      onClick={() => handleEdit(course)}
                    >
                      ✏️ Edit
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(course.id)}
                    >
                      🗑️ Delete
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Courses;
