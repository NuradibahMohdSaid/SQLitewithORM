import { useEffect, useState } from "react";
const API_URL = import.meta.env.VITE_API_URL ?? "";

function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");
  const [editId, setEditId] = useState(null); // null = adding, number = editing

  async function loadStudents() {
    const response = await fetch(`${API_URL}/api/students`);
    const data = await response.json();
    setStudents(data);
  }

  function clearForm() {
    setName("");
    setEmail("");
    setCourse("");
    setEditId(null);
  }

  // Adds a new student, or updates one if we are editing
  async function saveStudent(event) {
    event.preventDefault();

    const isEditing = editId !== null;
    const address = isEditing? `${API_URL}/api/students?id=${editId}`: `${API_URL}/api/students`;

    const response = await fetch(address, {
      method: isEditing ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, course })
    });

    if (!response.ok) {
      alert("Could not save student");
      return;
    }

    clearForm();
    await loadStudents();
  }

  // Puts the student's details into the form
  function startEdit(student) {
    setEditId(student.id);
    setName(student.name);
    setEmail(student.email);
    setCourse(student.course);
  }

  async function deleteStudent(id) {
    await fetch(`${API_URL}/api/students?id=${id}`, { method: "DELETE" });
    if (id === editId) clearForm();
    await loadStudents();
  }

  useEffect(() => {
    loadStudents();
  }, []);

  return (
    <main>
      <h1>Student Management</h1>

      <form onSubmit={saveStudent}>
        <input
          placeholder="Name"
          value={name}
          onChange={event => setName(event.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={event => setEmail(event.target.value)}
          required
        />
        <input
          placeholder="Course"
          value={course}
          onChange={event => setCourse(event.target.value)}
          required
        />
        <button type="submit">
          {editId === null ? "Add Student" : "Update Student"}
        </button>
        {editId !== null && (
          <button type="button" onClick={clearForm}>Cancel</button>
        )}
      </form>

      <h2>Student List</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>No.</th>
              <th>Name</th>
              <th>Email</th>
              <th>Course</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, index) => (
              <tr key={student.id}>
                <td>{index + 1}</td>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>{student.course}</td>
                <td className="actions">
                  <button onClick={() => startEdit(student)}>Edit</button>
                  <button className="delete" onClick={() => deleteStudent(student.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}

export default App;