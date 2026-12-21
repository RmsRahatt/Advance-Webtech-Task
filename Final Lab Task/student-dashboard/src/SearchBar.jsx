import { useContext } from "react";
import { StudentContext } from "./StudentContext";
import "./App.css";

export default function SearchBar() {
  const { searchQuery, setSearchQuery } = useContext(StudentContext);

  return (
    <div className="search-bar">
      <input
        type="text"
        className="search-input"
        placeholder="Search by name or major.."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
    </div>
  );
}