import SummaryCards from "../components/SummaryCards";
import AssignmentList from "../components/AssignmentList";
import UpcomingAssignments from "../components/UpcomingAssignment";
import QuickLinks from "../components/QuickLinks";

function Dashboard() {
  return (
    <main className="dashboard">
      <div className="page-heading">
        <h2>Dashboard</h2>
        <p>Here is an overview of your assignments.</p>
      </div>

      <SummaryCards />

      <AssignmentList />
      <div className="dashboard-bottom">
        <UpcomingAssignments/>
        <QuickLinks/>
      </div>
    </main>
  );
}

export default Dashboard;