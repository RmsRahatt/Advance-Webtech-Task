import { useContext, useEffect } from "react";
import "./App.css";
import { StudentContext } from "./StudentContext";
import DashboardHeader from "./DashboardHeader";
import StatBadge from "./StatBadge";
import StudentCard from "./StudentCard";
import SearchBar from "./SearchBar";
import SortControls from "./SortControls";
import AddStudentForm from "./AddStudentForm";

export default function App() {
  const { students, displayedStudents, loading, favorites, notification } =
    useContext(StudentContext);

  useEffect(() => {
    document.title = "Dashboard — " + displayedStudents.length + " Students";
  }, [displayedStudents.length]);

  let averageGpa = "0.00";
  if (students.length > 0) {
    let total = 0;
    for (let i = 0; i < students.length; i++) {
      total = total + students[i].gpa;
    }
    averageGpa = (total / students.length).toFixed(2);
  }

  return (
    <div className="dashboard-container">
      <DashboardHeader
        title="AIUB Student Dashboard"
        tagline="Department of Computer Science — Academic Performance Tracker"
        favoriteCount={favorites.length}
      />

      {notification !== "" && (
        <div className="notification-box">
          <p>{notification}</p>
        </div>
      )}

      <div className="summary-bar">
        <StatBadge label="Total Students" value={students.length} />
        <StatBadge label="Average GPA" value={averageGpa} />
        <StatBadge label="Semester" value="Fall 2026" />
      </div>

      <AddStudentForm />

      <div className="controls-bar">
        <SearchBar />
        <SortControls />
      </div>

      {loading ? (
        <div className="loading-box">
          <div className="spinner"></div>
          <p>Loading students...</p>
        </div>
      ) : displayedStudents.length === 0 ? (
        <div className="empty-state">
          <p>No students found.</p>
        </div>
      ) : (
        <div className="student-grid">
          {displayedStudents.map((student) => (
            <StudentCard
              key={student.id}
              name={student.name}
              id={student.id}
              avatar={student.avatar}
              gpa={student.gpa}
              major={student.major}
              credits={student.credits}
              courses={student.courses}
            />
          ))}
        </div>
      )}
    </div>
  );
}