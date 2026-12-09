import PropTypes from 'prop-types';
import './App.css';

export default function DashboardHeader({ title, tagline, favoriteCount }) {
  return (
    <header className="dashboard-header">
      <div>
        <h1 className="header-title">{title}</h1>
        <p className="header-tagline">{tagline}</p>
      </div>

      <div className="header-right">
        <span className="header-fav-badge">Favorites: {favoriteCount}</span>
        <nav className="header-nav">
          <a href="#overview">Overview</a>
          <a href="#students">Students</a>
          <a href="#courses">Courses</a>
        </nav>
      </div>
    </header>
  );
}

DashboardHeader.propTypes = {
  title: PropTypes.string.isRequired,
  tagline: PropTypes.string.isRequired,
  favoriteCount: PropTypes.number.isRequired,
};