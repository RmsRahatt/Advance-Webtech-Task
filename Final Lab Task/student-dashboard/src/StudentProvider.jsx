import { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { StudentContext } from "./StudentContext";

const STORAGE_KEY = "aiub_students_data";

const initialStudents = [
  {
    id: "23-55028-3",
    name: "Rahat Mostakim",
    avatar: "/images/aiub.svg",
    gpa: 3.88,
    major: "Computer Science & Engineering",
    credits: 118,
    courses: [
      { courseName: "Advanced Web Tech", color: "#2563eb" },
      { courseName: "Software Quality", color: "#059669" },
      { courseName: "Computer Networks", color: "#7c3aed" },
    ],
  },
  {
    id: "23-55041-3",
    name: "Pranta Saha",
    avatar: "/images/aiub.svg",
    gpa: 3.92,
    major: "Computer Science & Engineering",
    credits: 120,
    courses: [
      { courseName: "Machine Learning", color: "#db2777" },
      { courseName: "Advanced Web Tech", color: "#2563eb" },
    ],
  },
  {
    id: "23-55102-3",
    name: "Nusrat Jahan",
    avatar: "/images/aiub.svg",
    gpa: 3.75,
    major: "Software Engineering",
    credits: 105,
    courses: [
      { courseName: "UI/UX Design", color: "#d97706" },
      { courseName: "Database Systems", color: "#0891b2" },
    ],
  },
  {
    id: "23-55189-3",
    name: "Tanvir Ahmed",
    avatar: "/images/aiub.svg",
    gpa: 3.64,
    major: "Data Science",
    credits: 96,
    courses: [
      { courseName: "Data Mining", color: "#4f46e5" },
      { courseName: "Statistics", color: "#059669" },
      { courseName: "Python Lab", color: "#dc2626" },
    ],
  },
];

function getSavedStudents() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    return JSON.parse(saved);
  }
  return [];
}

function getInitialLoading() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    return false;
  }
  return true;
}

export function StudentProvider({ children }) {
  const [students, setStudents] = useState(getSavedStudents);
  const [loading, setLoading] = useState(getInitialLoading);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [favorites, setFavorites] = useState([]);
  const [notification, setNotification] = useState("");

  useEffect(() => {
    if (loading === false) {
      return;
    }

    const timer = setTimeout(() => {
      setStudents(initialStudents);
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, [loading]);

  useEffect(() => {
    if (loading === false) {
      const data = JSON.stringify(students);
      localStorage.setItem(STORAGE_KEY, data);
    }
  }, [students, loading]);

  useEffect(() => {
    if (notification === "") {
      return;
    }

    const timer = setTimeout(() => {
      setNotification("");
    }, 3000);

    return () => clearTimeout(timer);
  }, [notification]);

  function toggleFavorite(studentId) {
    const alreadyFavorite = favorites.includes(studentId);
    if (alreadyFavorite) {
      const updatedFavorites = favorites.filter((id) => id !== studentId);
      setFavorites(updatedFavorites);
    } else {
      const updatedFavorites = favorites.concat(studentId);
      setFavorites(updatedFavorites);
    }
  }

  function addStudent(newStudent) {
    const updatedStudents = [newStudent].concat(students);
    setStudents(updatedStudents);
    setNotification(newStudent.name + " added successfully!");
  }

  function removeStudent(studentId) {
    const updatedStudents = students.filter((student) => student.id !== studentId);
    setStudents(updatedStudents);

    const updatedFavorites = favorites.filter((id) => id !== studentId);
    setFavorites(updatedFavorites);

    setNotification("Student removed successfully!");
  }

  const filteredStudents = students.filter((student) => {
    const query = searchQuery.toLowerCase();
    const matchName = student.name.toLowerCase().includes(query);
    const matchMajor = student.major.toLowerCase().includes(query);
    return matchName || matchMajor;
  });

  const displayedStudents = filteredStudents.slice().sort((a, b) => {
    if (sortBy === "name") {
      return a.name.localeCompare(b.name);
    }
    if (sortBy === "gpa") {
      return b.gpa - a.gpa;
    }
    return 0;
  });

  return (
    <StudentContext.Provider
      value={{
        students,
        displayedStudents,
        loading,
        searchQuery,
        setSearchQuery,
        sortBy,
        setSortBy,
        favorites,
        toggleFavorite,
        addStudent,
        removeStudent,
        notification,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

StudentProvider.propTypes = {
  children: PropTypes.node.isRequired,
};