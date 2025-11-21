import AddUser from "../components/AddUser";

export default function Register({ showMessage }) {
  return (
    <div className="page">
      <h2>Register User</h2>
      <AddUser showMessage={showMessage} />
    </div>
  );
}
