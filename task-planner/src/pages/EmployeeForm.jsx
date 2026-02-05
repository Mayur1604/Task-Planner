const EmployeeForm = () => {

    const handleSubmit = async (e) => {
      e.preventDefault();
  
      const updateData = {
        status: e.target.status.value,
        progressNotes: e.target.notes.value,
        lastUpdatedOn: new Date().toISOString()
      };
  
      try {
        const response = await fetch("http://localhost:8080/api/tasks/1", {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(updateData)
        });
  
        if (response.ok) {
          alert("Task updated successfully");
          e.target.reset();
        } else {
          alert("Failed to update task");
        }
      } catch (error) {
        console.error(error);
        alert("Server error");
      }
    };
  
    return (
      <div className="container py-4">
        <div className="card task-card" style={{ maxWidth: '800px', margin: 'auto' }}>
          <h4 className="task-header accent-employee">Update Task Progress</h4>
          <form onSubmit={handleSubmit} className="row g-3">
            <div className="col-md-6">
              <label className="form-label fw-bold">Status</label>
              <select name="status" className="form-select task-input">
                <option>Pending</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>
            </div>
            <div className="col-md-6">
              <label className="form-label fw-bold">Current Time</label>
              <input type="text" className="form-control task-input bg-light" value={new Date().toLocaleString()} readOnly />
            </div>
            <div className="col-12">
              <label className="form-label fw-bold">Progress Notes</label>
              <textarea name="notes" className="form-control task-input" rows="3"></textarea>
            </div>
            <div className="col-12 text-end">
              <button type="submit" className="btn btn-success task-btn">Update Status</button>
            </div>
          </form>
        </div>
      </div>
    );
  };
  export default EmployeeForm;
  