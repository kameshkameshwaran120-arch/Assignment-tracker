function Dashboard({ assignments }) {
  const total = assignments.length;
  const pending = assignments.filter(
    (item) => item.status === "Pending"
  ).length;
  const submitted = assignments.filter(
    (item) => item.status === "Submitted"
  ).length;
  const late = assignments.filter(
    (item) => item.status === "Late"
  ).length;

  return (
    <div className="dashboard">
      <div className="card">
        <h3>Total</h3>
        <h2>{total}</h2>
      </div>

      <div className="card">
        <h3>Pending</h3>
        <h2>{pending}</h2>
      </div>

      <div className="card">
        <h3>Submitted</h3>
        <h2>{submitted}</h2>
      </div>

      <div className="card">
        <h3>Late</h3>
        <h2>{late}</h2>
      </div>
    </div>
  );
}

export default Dashboard;