import "./Employees.css"
import { useState } from "react";
import { useNavigate } from "react-router-dom";
function Employees({ Employees }) {
    const employees = [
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
    ]
    const [search, setSearch] = useState("");
    const filteredEmployees = employees.filter((employee) => {
        return (
            employee.name.toLowerCase().includes(search.toLowerCase()) ||
            employee.id.toLowerCase().includes(search.toLowerCase())
        );
    });
    {
        filteredEmployees.length === 0 && (
            <tr>
                <td colSpan="6">No employees found</td>
            </tr>
        )
    }
    const navigate = useNavigate();
    return (<>
        <div className="employees-page">
            <div className="employees-header">
                <h1 className="employees-head">Employee Management</h1>
                <p className="employees-para">Manage and monitor your organization employees.</p>
            </div>
            <div className="employee-directory">
                <div className="directory-top">
                    <h1 className="directory-head">Employee Directory</h1>
                    <p className="directory-para">View and manage all your employees</p>
                    <button
                        className="add-employee-btn"
                        onClick={() => navigate("/add-employee")}
                    >
                        + Add Employee
                    </button>
                    <div className="employee-search">
                        <input
                            type="text"
                            placeholder="Search employees by name or ID..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                </div>
                <div className="employee-table-container">
                    <div className="employees-table">
                        <thead>
                            <tr>
                                <th>Employee ID</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Department</th>
                                <th>status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredEmployees.map((employee) => (
                                <tr key={employee.id}>
                                    <td>{employee.id}</td>
                                    <td>{employee.name}</td>
                                    <td>{employee.department}</td>
                                    <td>{employee.email}</td>

                                    <td>
                                        <span className={`employee-status ${employee.status === "Active" ? "status-active" : "status-leave"}`}>
                                            {employee.status}
                                        </span>
                                    </td>

                                    <td>
                                        <button className="view-btn">View</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </div>
                </div>

            </div>
        </div>
    </>)
}
export default Employees;