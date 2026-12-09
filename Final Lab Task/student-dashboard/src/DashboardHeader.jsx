import PropTypes from 'prop-types';
import './App.css';

export default function DashboardHeader({ title, tagline }) {
  return (
    <header className="dashboard-header">
      <div>
        <h1 className="header-title">{title}</h1>
        <p className="header-tagline">{tagline}</p>
      </div>

      <nav className="header-nav">
        <a href="#overview">Overview</a>
        <a href="#students">Students</a>
        <a href="#courses">Courses</a>
      </nav>
    </header>
  );
}

DashboardHeader.propTypes = {
  title: PropTypes.string.isRequired,
  tagline: PropTypes.string.isRequired,
};