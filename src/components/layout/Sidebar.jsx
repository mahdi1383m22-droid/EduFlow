import { managerMenuItems } from "../../data/menuItems";
import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside
      style={{
        width: "220px",
        minHeight: "100vh",
        background: "#f8f9fa",
        padding: "20px",
        borderRight: "1px solid #ddd",
      }}
    >
      <h3>Menu</h3>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {managerMenuItems.map((item) => (
          <li key={item.title} style={{ margin: "12px 0" }}>
           <NavLink
  to={item.path || "#"}
  style={({ isActive }) => ({
    display: "block",
    padding: "10px",
    textDecoration: "none",
    color: isActive ? "#2563eb" : "#333",
    fontWeight: isActive ? "bold" : "normal",
    borderRadius: "8px",
  })}
>
  {item.title}
</NavLink>
          </li>
        ))}
      </ul>
    </aside>
  );
}

export default Sidebar;