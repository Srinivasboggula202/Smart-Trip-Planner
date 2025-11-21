import TripSummary from "../components/TripSummary";

export default function SummaryPage({ showMessage }) {
  return (
    <div className="page">
      <h2>Trip Summary Dashboard</h2>
      <TripSummary showMessage={showMessage} />
    </div>
  );
}
