import "./Navbar.css";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <ul>
        <li>تماس با ما</li>
        <li>درباره ما</li>
        <li>اساتید</li>
        <li>دوره‌ها</li>
        <li>
          <Link to="/">صفحه اصلی</Link>
        </li>
        <li className="login">
          <Link to="/login">ورود</Link>
        </li>
         <li className="register">
          <Link to="/register">ثبت‌نام</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;