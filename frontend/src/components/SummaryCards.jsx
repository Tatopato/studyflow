function SummaryCards() {
    return (
      <section className="summary-section">
        <div className="summary-card">
          <h3>Total Assignments</h3>
          <p className="summary-number">12</p>
        </div>
  
        <div className="summary-card">
          <h3>Pending</h3>
          <p className="summary-number">5</p>
        </div>
  
        <div className="summary-card">
          <h3>In Progress</h3>
          <p className="summary-number">4</p>
        </div>
  
        <div className="summary-card">
          <h3>Completed</h3>
          <p className="summary-number">3</p>
        </div>
      </section>
    );
  }
  
  export default SummaryCards;