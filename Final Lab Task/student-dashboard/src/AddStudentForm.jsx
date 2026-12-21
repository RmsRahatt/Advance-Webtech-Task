import { useState, useContext } from "react";
import { StudentContext } from "./StudentContext";
import "./App.css";

const colors = ["#2563eb", "#059669", "#7c3aed", "#db2777", "#d97706"];

export default function AddStudentForm() {
  const { students, addStudent } = useContext(StudentContext);

  const [name, setName] = useState("");
  const [id, setId] = useState("");
  const [major, setMajor] = useState("");
  const [gpa, setGpa] = useState("");
  const [courses, setCourses] = useState("");
  const [errors, setErrors] = useState({});

  function handleSubmit(e) {
    e.preventDefault();

    let newErrors = {};
    let hasError = false;

    if (name.trim() === "") {
      newErrors.name = "Name is required";
      hasError = true;
    }

    if (id.trim() === "") {
      newErrors.id = "ID is required";
      hasError = true;
    } else if (isNaN(id)) {
      newErrors.id = "ID must be a number";
      hasError = true;
    } else {
      for (let i = 0; i < students.length; i++) {
        if (students[i].id === id.trim()) {
          newErrors.id = "ID already exists";
          hasError = true;
        }
      }
    }

    if (major.trim() === "") {
      newErrors.major = "Major is required";
      hasError = true;
    }

    if (gpa === "") {
      newErrors.gpa = "GPA is required";
      hasError = true;
    } else if (isNaN(gpa)) {
      newErrors.gpa = "GPA must be a number";
      hasError = true;
    } else if (Number(gpa) < 0) {
      newErrors.gpa = "GPA must be between 0 and 4.0";
      hasError = true;
    } else if (Number(gpa) > 4) {
      newErrors.gpa = "GPA must be between 0 and 4.0";
      hasError = true;
    }

    setErrors(newErrors);

    if (hasError) {
      return;
    }

    let courseArray = [];
    if (courses.trim() !== "") {
      let parts = courses.split(",");
      for (let i = 0; i < parts.length; i++) {
        let courseName = parts[i].trim();
        if (courseName !== "") {
          let courseColor = "#2563eb";
          if (i < colors.length) {
            courseColor = colors[i];
          }
          courseArray.push({
            courseName: courseName,
            color: courseColor,
          });
        }
      }
    }

    let newStudent = {
      id: id.trim(),
      name: name.trim(),
      avatar: "/images/aiub.svg",
      gpa: Number(gpa),
      major: major.trim(),
      credits: 0,
      courses: courseArray,
    };

    addStudent(newStudent);

    setName("");
    setId("");
    setMajor("");
    setGpa("");
    setCourses("");
    setErrors({});
  }

  return (
    <form className="add-student-form" onSubmit={handleSubmit}>
      <h2 className="form-title">Add New Student</h2>

      <div className="form-grid">
        <div className="form-group">
          <label>Full Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          {errors.name && <p className="error-text">{errors.name}</p>}
        </div>

        <div className="form-group">
          <label>Student ID</label>
          <input
            type="text"
            value={id}
            onChange={(e) => setId(e.target.value)}
          />
          {errors.id && <p className="error-text">{errors.id}</p>}
        </div>

        <div className="form-group">
          <label>Major</label>
          <input
            type="text"
            value={major}
            onChange={(e) => setMajor(e.target.value)}
          />
          {errors.major && <p className="error-text">{errors.major}</p>}
        </div>

        <div className="form-group">
          <label>GPA</label>
          <input
            type="number"
            step="0.01"
            value={gpa}
            onChange={(e) => setGpa(e.target.value)}
          />
          {errors.gpa && <p className="error-text">{errors.gpa}</p>}
        </div>

        <div className="form-group form-group-full">
          <label>Courses (comma separated)</label>
          <input
            type="text"
            value={courses}
            onChange={(e) => setCourses(e.target.value)}
          />
        </div>
      </div>

      <button type="submit" className="submit-btn">
        Add Student
      </button>
    </form>
  );
}