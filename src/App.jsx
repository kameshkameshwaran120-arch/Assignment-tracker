import { useState, useEffect } from "react";
import "./App.css";
import AssignmentForm from "./components/AssignmentForm";
import AssignmentList from "./components/AssignmentList";
import Dashboard from "./components/Dashboard";

function App() {
  const [assignments, setAssignments] = useState(() => {
    const saved = localStorage.getItem("assignments");
    return saved ? JSON.parse(saved) : [];
  });

  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem("assignments", JSON.stringify(assignments));
  }, [assignments]);

  const addAssignment = (assignment) => {
    setAssignments([...assignments, assignment]);
  };

  const updateStatus = (index, status) => {
    const updated = [...assignments];
    updated[index].status = status;
    setAssignments(updated);
  };

  const deleteAssignment = (index) => {
    if (window.confirm("Delete this assignment?")) {
      setAssignments(assignments.filter((_, i) => i !== index));
    }
  };

  const clearAll = () => {
    if (window.confirm("Delete all assignments?")) {
      setAssignments([]);
    }
  };

  const filteredAssignments = assignments.filter((item) =>
    item.subject.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>📚 College Assignment Submission Tracker</h1>

      <AssignmentForm addAssignment={addAssignment} />

      <Dashboard assignments={assignments} />

      <input
        className="search"
        type="text"
        placeholder="🔍 Search by Subject..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button className="clear-btn" onClick={clearAll}>
        Clear All
      </button>

      <AssignmentList
        assignments={filteredAssignments}
        updateStatus={updateStatus}
        deleteAssignment={deleteAssignment}
      />

      <footer className="footer">
        © 2026 | Developed by Kameshwaran ❤️
      </footer>
    </div>
  );
}

export default App;