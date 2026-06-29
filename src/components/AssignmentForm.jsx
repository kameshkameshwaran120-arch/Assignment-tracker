import { useState } from "react";

function AssignmentForm({ addAssignment }) {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [dueDate, setDueDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !subject || !dueDate) {
      alert("Please fill all fields");
      return;
    }

    addAssignment({
      title,
      subject,
      dueDate,
      status: "Pending",
    });

    setTitle("");
    setSubject("");
    setDueDate("");
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Add New Assignment</h2>

      <input
        type="text"
        placeholder="Assignment Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="text"
        placeholder="Subject"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
      />

      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />

      <button type="submit">➕ Add Assignment</button>
    </form>
  );
}

export default AssignmentForm;