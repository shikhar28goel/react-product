import { Link, useNavigate } from "react-router-dom";
import "./header.css";

export default function User() {
    const navigate=useNavigate();
  const userData = [
    { name: "rahul", id: 1 },
    { name: "sumit", id: 2 },
    { name: "rohit", id: 3 },
    { name: "rajesh", id: 4 },
    { name: "robin", id: 5 },
    { name: "raghav", id: 6 },
    { name: "rachit", id: 7 },
  ];
  return (
    <div style={{ textAlign: "left", marginLeft: 20 }} className="college">
      <h2>User List Page</h2>

      <div>
        {userData.map((item, index) => (
          <li key={index}>
            {/* <Link to={"/userdetail/"+item.id}>{item.name}</Link> */}
            <button onClick={()=>{
                navigate("/userdetail/"+item.id, {state:{id:item.id}});
            }}>
                {item.name}
            </button>
          </li>
        ))}
      </div>
    </div>
  );
}
