function AssignmentList({
  assignments,
  updateStatus,
  deleteAssignment,
}) {
  return (
    <div className="list">
      <h2>Assignment List</h2>

      {assignments.length === 0 ? (
        <p style={{ textAlign: "center" }}>
          No Assignments Available
        </p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Subject</th>
              <th>Due Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {assignments.map((item, index) => (
              <tr key={index}>
                <td>{item.title}</td>
                <td>{item.subject}</td>
                <td>{item.dueDate}</td>

                <td>
                  <select
                    value={item.status}
                    onChange={(e) =>
                      updateStatus(index, e.target.value)
                    }
                  >
                    <option value="Pending">🟠 Pending</option>
                    <option value="Submitted">🟢 Submitted</option>
                    <option value="Late">🔴 Late</option>
                  </select>
                </td>

                <td>
                  <button
                    className="delete-btn"
                    onClick={() => deleteAssignment(index)}
                  >
                    🗑 Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AssignmentList;