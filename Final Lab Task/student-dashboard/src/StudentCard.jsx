import { useState } from 'react';
import PropTypes from 'prop-types';
import './App.css';
import StatBadge from './StatBadge';
import CourseTag from './CourseTag';

export default function StudentCard({
  name,
  id,
  avatar,
  gpa,
  major,
  credits,
  courses,
  onFavoriteToggle,
}) {
  const [isFavorite, setIsFavorite] = useState(false);

  const handleToggle = () => {
    const nextState = !isFavorite;
    setIsFavorite(nextState);
    onFavoriteToggle(nextState);
  };

  return (
    <div className={`student-card ${isFavorite ? 'favorite-card' : ''}`}>
      <div className="student-top">
        <div className="student-profile">
          <img src={avatar} alt={name} className="student-avatar" />
          <div>
            <h3 className="student-name">{name}</h3>
            <p className="student-id">ID: {id}</p>
          </div>
        </div>

        <button
          type="button"
          className={`fav-btn ${isFavorite ? 'is-favorite' : ''}`}
          onClick={handleToggle}
        >
          {isFavorite ? '♥' : '♡'}
        </button>
      </div>

      <p className="student-major">{major}</p>

      <div className="stats-row">
        <StatBadge label="GPA" value={gpa.toFixed(2)}></StatBadge>
        <StatBadge label="Credits" value={credits}></StatBadge>
      </div>

      <div className="courses-container">
        {courses.map((course, index) => (
          <CourseTag
            key={index}
            courseName={course.courseName}
            color={course.color}
          ></CourseTag>
        ))}
      </div>
    </div>
  );
}

StudentCard.propTypes = {
  name: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
  avatar: PropTypes.string.isRequired,
  gpa: PropTypes.number.isRequired,
  major: PropTypes.string.isRequired,
  credits: PropTypes.number.isRequired,
  courses: PropTypes.arrayOf(
    PropTypes.shape({
      courseName: PropTypes.string.isRequired,
      color: PropTypes.string.isRequired,
    })
  ).isRequired,
  onFavoriteToggle: PropTypes.func.isRequired,
};