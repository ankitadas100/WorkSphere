import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./Component/Navbar";
import Sidebar from "./Component/Sidebar";
import Dashboard from "./pages/Dashboard";
// import EmployeeCharts from "./pages/EmployeeCharts";
// import RecentEmployees from "./pages/RecentEmployees";
import Employees from "./pages/Employees";
import AddEmployee from "./pages/AddEmployee";
import "./App.css";

function App() {
  const [Employee,setEmployee]=useState([
    {
     id: "EMP001",
        name: "Rahul Sharma",
        department: "IT",
        email: "rahul@gmail.com",
        status: "Active"
  },
  {
     id: "EMP002",
        name: "Priya Das",
        department: "HR",
        email: "priya@gmail.com",
        status: "Active"
  },
  {
      id: "EMP003",
        name: "Arjun Roy",
        department: "Finance",
        email: "arjun@gmail.com",
        status: "On Leave"
  },
  {
     id: "EMP004",
        name: "Sneha Paul",
        department: "Marketing",
        email: "sneha@gmail.com",
        status: "Active"
  }

  ])
  return (
    <div className="app-container">

    
      <Sidebar />

      <div className="main-content">

        
        <Navbar />

        
        <main className="page-content">
         <Routes>
    <Route path="/" element={<Dashboard />} />

    <Route
        path="/employees"
        element={<Employees employees={Employee} />}
    />

    <Route
        path="/add-employee"
        element={
            <AddEmployee
                setEmployee={setEmployee}
            />
        }
    />
</Routes>
        </main>

      </div>
    </div>
  );
}

export default App;
