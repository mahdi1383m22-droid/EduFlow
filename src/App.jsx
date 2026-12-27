import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import StudentDashboard from "./pages/StudentDashboard";
import TeacherDashboard from "./pages/TeacherDashboard";
import SecretaryDashboard from "./pages/SecretaryDashboard";
import ManagerDashboard from "./pages/ManagerDashboard";

import Students from "./pages/Students";
import Teachers from "./pages/Teachers";
import Classes from "./pages/Classes";
import Terms from "./pages/Terms";
import Registration from "./pages/Registration";
import Grades from "./pages/Grades";
import Finance from "./pages/Finance";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";

import DashboardLayout from "./components/layout/DashboardLayout";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/student" element={<StudentDashboard />} />
      <Route path="/teacher" element={<TeacherDashboard />} />
      <Route path="/secretary" element={<SecretaryDashboard />} />
      <Route path="/manager" element={<DashboardLayout />}>

  <Route index element={<ManagerDashboard />} />
  <Route path="students" element={<Students />} />
  <Route path="teachers" element={<Teachers />} />
  <Route path="classes" element={<Classes />} />
  <Route path="terms" element={<Terms />} />
  <Route path="registration" element={<Registration />} />
  <Route path="grades" element={<Grades />} />
  <Route path="finance" element={<Finance />} />
  <Route path="reports" element={<Reports />} />
  <Route path="settings" element={<Settings />} />
</Route>
    </Routes>
  );
}

export default App;