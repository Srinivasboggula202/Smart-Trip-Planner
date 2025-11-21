import AddTrip from "../components/AddTrip";

export default function AddTripPage({ showMessage }) {
  return (
    <div className="page">
      <h2>Add New Trip</h2>
      <AddTrip showMessage={showMessage} />
    </div>
  );
}
