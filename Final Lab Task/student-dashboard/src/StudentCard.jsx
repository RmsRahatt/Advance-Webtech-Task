import { useContext } from "react";
import PropTypes from "prop-types";
import { StudentContext } from "./StudentContext";
import CourseTag from "./CourseTag";
import StatBadge from "./StatBadge";
import "./App.css";

export default function StudentCard({
  name,
  id,
  avatar,
  gpa,
  major,
  credits,
  courses,
}) {
  const { favorites, toggleFavorite, removeStudent } =
    useContext(StudentContext);

  const isFavorite = favorites.includes(id);

  let cardClass = "student-card";
  let favClass = "fav-btn";
  let favText = "♡";
  if (isFavorite) {
    cardClass = "student-card favorite-card";
    favClass = "fav-btn is-favorite";
    favText = "♥";
  }

  return (
    <div className={cardClass}>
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
          className={favClass}
          onClick={() => toggleFavorite(id)}
          title={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
        >
          {favText}
        </button>
      </div>

      <p className="student-major">{major}</p>

      <div className="stats-row">
        <StatBadge label="GPA" value={gpa.toFixed(2)} />
        <StatBadge label="Credits" value={credits} />
      </div>

      <div className="courses-container">
        {courses.map((course) => (
          <CourseTag
            key={course.courseName}
            courseName={course.courseName}
            color={course.color}
          />
        ))}
      </div>

      <button
        type="button"
        className="remove-btn"
        onClick={() => removeStudent(id)}
      >
        Remove Student
      </button>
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
};