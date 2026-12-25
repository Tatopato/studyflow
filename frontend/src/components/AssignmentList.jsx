function AssignmentList() {
    return (
      <section className="assignment-section">
        <h2>My Assignments</h2>
  
        <table className="assignment-table">
          <thead>
            <tr>
              <th>Assignment</th>
              <th>Course</th>
              <th>Due Date</th>
              <th>Status</th>
            </tr>
          </thead>
  
          <tbody>
            <tr>
              <td>Database Design</td>
              <td>Database Systems</td>
              <td>25 Nov 2026</td>
              <td>
                <span className="status pending">Pending</span>
              </td>
            </tr>
  
            <tr>
              <td>React Components</td>
              <td>Web Programming</td>
              <td>27 Nov 2026</td>
              <td>
                <span className="status progress">In Progress</span>
              </td>
            </tr>
  
            <tr>
              <td>Cloud Lab</td>
              <td>Cloud Computing</td>
              <td>29 Nov 2026</td>
              <td>
                <span className="status completed">Completed</span>
              </td>
            </tr>
  
            <tr>
              <td>Python Exercise</td>
              <td>Computer Programming</td>
              <td>30 Nov 2026</td>
              <td>
                <span className="status pending">Pending</span>
              </td>
            </tr>
          </tbody>
        </table>
      </section>
    );
  }
  
  export default AssignmentList;