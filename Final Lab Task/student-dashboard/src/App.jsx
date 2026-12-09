import { useEffect, useState } from 'react';
import './App.css';
import DashboardHeader from './DashboardHeader';
import StatBadge from './StatBadge';
import StudentCard from './StudentCard';
import SearchBar from './SearchBar';
import SortControls from './SortControls';

const initialStudents = [
  {
    id: '23-55028-3',
    name: 'Rahat Mostakim',
    avatar: '/images/aiub.svg',
    gpa: 3.88,
    major: 'Computer Science & Engineering',
    credits: 118,
    courses: [
      { courseName: 'Advanced Web Tech', color: '#2563eb' },
      { courseName: 'Software Quality', color: '#059669' },
      { courseName: 'Computer Networks', color: '#7c3aed' },
    ],
  },
  {
    id: '23-55041-3',
    name: 'Pranta Saha',
    avatar: '/images/aiub.svg',
    gpa: 3.92,
    major: 'Computer Science & Engineering',
    credits: 120,
    courses: [
      { courseName: 'Machine Learning', color: '#db2777' },
      { courseName: 'Advanced Web Tech', color: '#2563eb' },
    ],
  },
  {
    id: '23-55102-3',
    name: 'Nusrat Jahan',
    avatar: '/images/aiub.svg',
    gpa: 3.75,
    major: 'Software Engineering',
    credits: 105,
    courses: [
      { courseName: 'UI/UX Design', color: '#d97706' },
      { courseName: 'Database Systems', color: '#0891b2' },
    ],
  },
  {
    id: '23-55189-3',
    name: 'Tanvir Ahmed',
    avatar: '/images/aiub.svg',
    gpa: 3.64,
    major: 'Data Science',
    credits: 96,
    courses: [
      { courseName: 'Data Mining', color: '#4f46e5' },
      { courseName: 'Statistics', color: '#059669' },
      { courseName: 'Python Lab', color: '#dc2626' },
    ],
  },
];

export default function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [favoriteCount, setFavoriteCount] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setStudents(initialStudents);
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const handleFavoriteToggle = (isNowFavorite) => {
    setFavoriteCount((prev) => (isNowFavorite ? prev + 1 : prev - 1));
  };

  const filteredStudents = students.filter((student) => {
    const query = searchQuery.toLowerCase();
    return (
      student.name.toLowerCase().includes(query) ||
      student.major.toLowerCase().includes(query)
    );
  });

  const displayedStudents = [...filteredStudents].sort((a, b) => {
    if (sortBy === 'name') {
      return a.name.localeCompare(b.name);
    }
    if (sortBy === 'gpa') {
      return b.gpa - a.gpa;
    }
    return 0;
  });

  useEffect(() => {
    document.title = `Dashboard — ${displayedStudents.length} Students`;
  }, [displayedStudents.length]);

  const averageGpa =
    students.length > 0
      ? (
          students.reduce((sum, student) => sum + student.gpa, 0) /
          students.length
        ).toFixed(2)
      : '0.00';

  return (
    <div className="dashboard-container">
      <DashboardHeader
        title="AIUB Student Dashboard"
        tagline="Department of Computer Science — Academic Performance Tracker"
        favoriteCount={favoriteCount}
      ></DashboardHeader>

      <div className="summary-bar">
        <StatBadge label="Total Students" value={students.length}></StatBadge>
        <StatBadge label="Average GPA" value={averageGpa}></StatBadge>
        <StatBadge label="Semester" value="Fall 2026"></StatBadge>
      </div>

      <div className="controls-bar">
        <SearchBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        ></SearchBar>

        <SortControls
          sortBy={sortBy}
          onSortChange={setSortBy}
        ></SortControls>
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
              onFavoriteToggle={handleFavoriteToggle}
            ></StudentCard>
          ))}
        </div>
      )}
    </div>
  );
}