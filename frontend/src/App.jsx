
import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./Component/Navbar";
import Sidebar from "./Component/Sidebar";
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import AddEmployee from "./pages/AddEmployee";
import EmployeeDetails from "./pages/EmployeeDetails";
import EditEmployee from "./pages/EditEmployee";
import Departments from "./pages/Departments";
import "./App.css";

function App() {

  const [employees, setEmployees] = useState(() => {
    const savedEmployees = localStorage.getItem("employees");

    if (savedEmployees) {
      return JSON.parse(savedEmployees);
    }

    return [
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
    ];
  });

  useEffect(() => {
    localStorage.setItem("employees", JSON.stringify(employees));
  }, [employees]);

  return (
    <div className="app-container">

      <Sidebar />

      <div className="main-content">

        <Navbar />

        <main className="page-content">
          <Routes>

            <Route
              path="/"
              element={<Dashboard employees={employees} />}
            />

            <Route
              path="/employees"
              element={<Employees employees={employees} />}
            />
            <Route
              path="/departments"
              element={<Departments />}
            />

            <Route
              path="/add-employee"
              element={<AddEmployee setEmployees={setEmployees} />}
            />

            <Route
              path="/employee-details/:id"
              element={
                <EmployeeDetails
                  employees={employees}
                  setEmployees={setEmployees}
                />
              }
            />

            <Route
              path="/edit-employee/:id"
              element={
                <EditEmployee
                  employees={employees}
                  setEmployees={setEmployees}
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
