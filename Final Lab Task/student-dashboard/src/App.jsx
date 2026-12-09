import './App.css';
import DashboardHeader from './DashboardHeader';
import StatBadge from './StatBadge';
import StudentCard from './StudentCard';

const studentsData = [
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
  const averageGpa = (
    studentsData.reduce((sum, student) => sum + student.gpa, 0) / studentsData.length
  ).toFixed(2);

  return (
    <div className="dashboard-container">
      <DashboardHeader
        title="AIUB Student Dashboard"
        tagline="Department of Computer Science — Academic Performance Tracker"
      ></DashboardHeader>

      <div className="summary-bar">
        <StatBadge label="Total Students" value={studentsData.length}></StatBadge>
        <StatBadge label="Average GPA" value={averageGpa}></StatBadge>
        <StatBadge label="Semester" value="Fall 2026"></StatBadge>
      </div>

      <div className="student-grid">
        {studentsData.map((student) => (
          <StudentCard
            key={student.id}
            name={student.name}
            id={student.id}
            avatar={student.avatar}
            gpa={student.gpa}
            major={student.major}
            credits={student.credits}
            courses={student.courses}
          ></StudentCard>
        ))}
      </div>
    </div>
  );
}