import { useEffect, useState } from "react";

const CollectorForm = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/tasks")
      .then(res => res.json())
      .then(data => setTasks(data));
  }, []);

  return (
    <div className="container py-4">
      <div className="card task-card">
        <h4 className="task-header accent-collector">Hon. Collector Overview</h4>
        <div className="table-responsive rounded border">
          <table className="table table-hover mb-0">
            <thead className="table-dark">
              <tr>
                <th>Task</th>
                <th>Department</th>
                <th>Status</th>
                <th>Deadline</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map(task => (
                <tr key={task.id}>
                  <td className="fw-bold">{task.title}</td>
                  <td><span className="badge bg-light text-dark border">{task.department}</span></td>
                  <td><span className="badge bg-info text-dark">{task.status}</span></td>
                  <td className="text-muted">{task.deadline}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
export default CollectorForm;
