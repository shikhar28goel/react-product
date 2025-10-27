import { Link, NavLink, Outlet } from "react-router-dom";
import "./header.css";

export default function College() {
  return (
    <div style={{ textAlign: "center" }} className="college">
      <h1>College Page</h1>
      <Link to="/">
        <h2>Go to Home</h2>
      </Link>

      <NavLink to="" className="link">
        Student
      </NavLink>
      <NavLink to="department" className="link">
        Department
      </NavLink>
      <NavLink to="studentdetail" className="link">
        Student Detail
      </NavLink>
      <Outlet />
    </div>
  );
}
