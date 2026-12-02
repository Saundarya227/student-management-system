
import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "http://localhost:8080/api/students";

function App() {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "",
    year: ""
  });
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState("");

  // Fetch all students
  const fetchStudents = async () => {
    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Could not fetch students");
      }

      const data = await response.json();
      setStudents(data);
    } catch (error) {
      setMessage("Unable to connect to the backend.");
      console.error(error);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Handle form input
  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value
    });
  };

  // Add or update a student
  const handleSubmit = async (event) => {
    event.preventDefault();

    const student = {
      ...formData,
      year: Number(formData.year)
    };

    try {
      const url = editId ? `${API_URL}/${editId}` : API_URL;
      const method = editId ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(student)
      });

      if (!response.ok) {
        throw new Error("Unable to save student");
      }

      setMessage(editId ? "Student updated successfully!" : "Student added successfully!");
      setFormData({
        name: "",
        email: "",
        department: "",
        year: ""
      });
      setEditId(null);
      fetchStudents();
    } catch (error) {
      setMessage("Error saving student. Please try again.");
      console.error(error);
    }
  };

  // Load student details into the form
  const handleEdit = (student) => {
    setFormData({
      name: student.name,
      email: student.email,
      department: student.department,
      year: student.year
    });
    setEditId(student.id);
    setMessage("");
  };

  // Delete a student
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
      });

      if (!response.ok) {
        throw new Error("Unable to delete student");
      }

      setMessage("Student deleted successfully!");
      fetchStudents();
    } catch (error) {
      setMessage("Error deleting student.");
      console.error(error);
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>Student Management System</h1>
        <p>Manage student records in one place</p>
      </header>

      <main className="container">
        <section className="form-section">
          <h2>{editId ? "Update Student" : "Add New Student"}</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Student Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="department"
              placeholder="Department"
              value={formData.department}
              onChange={handleChange}
              required
            />

            <input
              type="number"
              name="year"
              placeholder="Year of Study"
              min="1"
              max="5"
              value={formData.year}
              onChange={handleChange}
              required
            />

            <button type="submit">
              {editId ? "Update Student" : "Add Student"}
            </button>

            {editId && (
              <button
                type="button"
                className="cancel-btn"
                onClick={() => {
                  setEditId(null);
                  setFormData({
                    name: "",
                    email: "",
                    department: "",
                    year: ""
                  });
                }}
              >
                Cancel
              </button>
            )}
          </form>
        </section>

        <section className="table-section">
          <h2>Student Records</h2>
          <p className="count">Total Students: {students.length}</p>

          {message && <p className="message">{message}</p>}

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Year</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {students.length === 0 ? (
                  <tr>
                    <td colSpan="6">No student records found.</td>
                  </tr>
                ) : (
                  students.map((student) => (
                    <tr key={student.id}>
                      <td>{student.id}</td>
                      <td>{student.name}</td>
                      <td>{student.email}</td>
                      <td>{student.department}</td>
                      <td>{student.year}</td>
                      <td>
                        <button
                          className="edit-btn"
                          onClick={() => handleEdit(student)}
                        >
                          Edit
                        </button>
                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(student.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
