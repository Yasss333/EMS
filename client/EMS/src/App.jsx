import {Toaster} from "react-hot-toast";
import LoginLanding from "./pages/LoginLanding.jsx";
import {Routes, Route, Navigate} from "react-router-dom"
import Layout from "./pages/Layout";
import Dashboard from "./pages/Dashboard";
import Employee from "./pages/Employee";
import Attendance from "./pages/Attendance";
import Leave from "./pages/Leave";
import Payslips from "./pages/Payslips";
import Settings from "./pages/Settings";
import LoginForm from "./components/LoginForm";


const App = () => {
  return (
    <>
    <Toaster/>
    <Routes>
      <Route path="/login" element={<LoginLanding/>} />
      <Route path="/login/admin"  element={<LoginForm role="Admin"
      title="Admin Portal" subtitle="Sign in to continue"/>} />
      <Route path="/login/employee"  element={<LoginForm role="Employee"
       title="Employee Portal" subtitle="Sign in to continue"/> } />
      <Route element={<Layout/>}>
      <Route path="/dashboard" element={<Dashboard/>}/>
      <Route path="/employees" element={<Employee/>}/>
      <Route path="/attendance" element={<Attendance/>}/>
      <Route path="/leave" element={<Leave/>}/>
      <Route path="/payslips" element={<Payslips/>}/>
      <Route path="/settings" element={<Settings/>}/>
      </Route>
      <Route path="/prints/payslips/:id" element={<Payslips/>}/>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
    </>
  )
}

export default App