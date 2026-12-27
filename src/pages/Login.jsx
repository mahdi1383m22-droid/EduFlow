import { Link } from "react-router-dom";

function Login() {
  return (
    <div style={{ textAlign: "center", marginTop: "80px" }}>
      <h1>ورود به سامانه</h1>

      <p>برای مشاهده امکانات، نقش مورد نظر را انتخاب کنید.</p>

      <br />

      <Link to="/student">
        <button>دانش‌آموز</button>
      </Link>

      <br /><br />

      <Link to="/teacher">
        <button>استاد</button>
      </Link>

      <br /><br />

      <Link to="/secretary">
        <button>منشی</button>
      </Link>

      <br /><br />

      <Link to="/manager">
        <button>مدیر</button>
      </Link>
    </div>
  );
}

export default Login;