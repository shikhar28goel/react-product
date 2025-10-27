import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import "./header.css";

export default function UserDetail() {
  const pramData = useParams();
  const location = useLocation();
  const { id } = location.state;

  return (
    <div style={{ textAlign: "left", marginLeft: 20 }} className="college">
      <h2>User Detail Page</h2>
      <h3>{pramData.id}</h3>
      <h3>{id}</h3>
      <Link to={"/user"}>Go Back to User</Link>
    </div>
  );
}
