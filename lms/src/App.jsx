import { useState } from "react";
import "./App.css";

function App() {
  const [list, setList] = useState([]);

  const [formData, setFormData] = useState({
    id: null,
    fullname: "",
    age: "",
    course: "",
    yearlevel: "",
  });

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // CREATE + UPDATE
  const handleSubmit = () => {
    if (!formData.fullname.trim() || !formData.course.trim()) {
      alert("Please fill out the name and course.");
      return;
    }

    if (formData.id) {
      // UPDATE
      setList(
        list.map((item) =>
          item.id === formData.id ? formData : item
        )
      );
    } else {
      // CREATE
      setList([...list, { ...formData, id: Date.now() }]);
    }

    resetForm();
  };

  // DELETE
  const deleteItem = (id) => {
    setList(list.filter((item) => item.id !== id));
  };

  // EDIT (load data to form)
  const editItem = (student) => {
    setFormData(student);
  };

  // CLEAR INPUTS
  const resetForm = () => {
    setFormData({
      id: null,
      fullname: "",
      age: "",
      course: "",
      yearlevel: "",
    });
  };

  return (
    <div className="container">
      <h2>Student List</h2>

      {/* FORM */}
      <div className="form-group">
        <input
          name="fullname"
          value={formData.fullname}
          onChange={handleChange}
          placeholder="Fullname"
        />

        <input
          name="age"
          value={formData.age}
          onChange={handleChange}
          placeholder="Age"
        />

        <input
          name="course"
          value={formData.course}
          onChange={handleChange}
          placeholder="Course"
        />

        <input
          name="yearlevel"
          value={formData.yearlevel}
          onChange={handleChange}
          placeholder="Year Level"
        />

        <button onClick={handleSubmit}>
          {formData.id ? "Update Student" : "Add Student"}
        </button>

        <button onClick={resetForm}>Clear</button>
      </div>

      <hr />

      {/* READ */}
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Course</th>
            <th>Year</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {list.map((student) => (
            <tr key={student.id}>
              <td>{student.fullname}</td>
              <td>{student.age}</td>
              <td>{student.course}</td>
              <td>{student.yearlevel}</td>
              <td>
                <button onClick={() => editItem(student)}>
                  Edit
                </button>

                <button onClick={() => deleteItem(student.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;