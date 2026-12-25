function UpcomingAssignments() {
    return (
      <section className="upcoming-section">
        <h2>Upcoming Assignments</h2>
  
        <div className="upcoming-list">
          <div className="upcoming-card">
            <h3>Database Project</h3>
            <p>Database Systems</p>
            <span>Due: 28 Nov 2026</span>
          </div>
  
          <div className="upcoming-card">
            <h3>React Dashboard</h3>
            <p>Web Programming</p>
            <span>Due: 30 Nov 2026</span>
          </div>
          <div className="upcoming-card">
            <h3>Cloud Deployment</h3>
            <p>Cloud Computing</p>
            <span>Due: 3 Dec 2026</span>
          </div>
        </div>
      </section>
    );
  }
  
  export default UpcomingAssignments;