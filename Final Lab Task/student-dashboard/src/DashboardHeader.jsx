import { useContext } from "react";
import PropTypes from "prop-types";
import { ThemeContext } from "./ThemeContext";
import "./App.css";

export default function DashboardHeader({ title, tagline, favoriteCount }) {
  const { theme, toggleTheme } = useContext(ThemeContext);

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
        <button
          type="button"
          className="sort-btn"
          onClick={toggleTheme}
        >
          {theme === "light" ? "Dark Mode" : "Light Mode"}
        </button>
      </div>
    </header>
  );
}

DashboardHeader.propTypes = {
  title: PropTypes.string.isRequired,
  tagline: PropTypes.string.isRequired,
  favoriteCount: PropTypes.number.isRequired,
};