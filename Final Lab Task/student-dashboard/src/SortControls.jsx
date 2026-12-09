import PropTypes from 'prop-types';
import './App.css';

export default function SortControls({ sortBy, onSortChange }) {
  return (
    <div className="sort-controls">
      <button
        type="button"
        className={`sort-btn ${sortBy === 'default' ? 'active' : ''}`}
        onClick={() => onSortChange('default')}
      >
        Default
      </button>
      <button
        type="button"
        className={`sort-btn ${sortBy === 'name' ? 'active' : ''}`}
        onClick={() => onSortChange('name')}
      >
        Name (A–Z)
      </button>
      <button
        type="button"
        className={`sort-btn ${sortBy === 'gpa' ? 'active' : ''}`}
        onClick={() => onSortChange('gpa')}
      >
        GPA (High to Low)
      </button>
    </div>
  );
}

SortControls.propTypes = {
  sortBy: PropTypes.string.isRequired,
  onSortChange: PropTypes.func.isRequired,
};