import TripList from "../components/TripList";

export default function TripsPage({ showMessage }) {
  return (
    <div className="page">
      <h2>View Trips</h2>
      <TripList showMessage={showMessage} />
    </div>
  );
}
