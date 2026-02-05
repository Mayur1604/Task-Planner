const OrganiserForm = () => {

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    try {
      const response = await fetch("http://localhost:8080/api/tasks", {
        method: "POST",
        body: formData
      });

      response.ok
        ? alert("Task assigned successfully")
        : alert("Failed to assign task");

      e.target.reset();
    } catch {
      alert("Server error");
    }
  };

  return (
    <div className="container py-4">
      <div className="card task-card">
        <h4 className="task-header accent-organiser text-center">Assign New Task</h4>
        <form onSubmit={handleSubmit} className="row g-3">
          <div className="col-md-6">
            <label className="form-label fw-bold">Task Title</label>
            <input type="text" name="title" className="form-control task-input" required />
          </div>
          <div className="col-md-6">
            <label className="form-label fw-bold">Deadline</label>
            <input type="date" name="deadline" className="form-control task-input" />
          </div>
          <div className="col-12">
            <label className="form-label fw-bold">Description</label>
            <textarea name="description" className="form-control task-input" rows="3"></textarea>
          </div>
          <div className="col-md-6">
            <label className="form-label fw-bold">Department</label>
            <select name="department" className="form-select task-input">
              <option value="">Select...</option>
              <option>IT</option><option>HR</option>
            </select>
          </div>
          <div className="col-md-6">
            <label className="form-label fw-bold">Attachment</label>
            <input type="file" className="form-control task-input" />
          </div>
          <div className="col-12 text-end mt-4">
            <button className="btn btn-primary task-btn">Assign Task</button>
          </div>
        </form>
      </div>
    </div>
  );
};
export default OrganiserForm