import {Toaster} from "react-hot-toast";
import LoginLanding from "./pages/LoginLanding";
import {Routes, Route} from "react-router-dom"
import Layout from "./pages/Layout";
import Dashboard from "./pages/Dashboard";
import Employee from "./pages/Employee";
import Attendance from "./pages/Attendance";
import Leave from "./pages/Leave";
import Payslips from "./pages/Payslips";
import Settings from "./pages/Settings";


const App = () => {
  return (
    <>
    <Toaster/>
    <Routes>
      <Route path="/login" element={<LoginLanding/>} />
      <Route element={<Layout/>}>
      <Route path="/dashboard" element={<Dashboard/>}/>
      <Route path="/employees" element={<Employee/>}/>
      <Route path="/attendance" element={<Attendance/>}/>
      <Route path="/leave" element={<Leave/>}/>
      <Route path="/payslips" element={<Payslips/>}/>
      <Route path="/settings" element={<Settings/>}/>
      </Route>
      <Route path="/prints/payslips/:id" element={<Payslips/>}/>
    </Routes>
    </>
  )
}

export default App