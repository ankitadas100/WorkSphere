
import "./Employees.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Employees({ employees }) {
    const [search, setSearch] = useState("");

    const navigate = useNavigate();

    // Filter employees by name or ID
    const filteredEmployees = employees.filter((employee) => {
        return (
            employee.name.toLowerCase().includes(search.toLowerCase()) ||
            employee.id.toLowerCase().includes(search.toLowerCase())
        );
    });

    return (
        <div className="employees-page">

            {/* Page Header */}
            <div className="employees-header">
                <h1 className="employees-head">
                    Employee Management
                </h1>

                <p className="employees-para">
                    Manage and monitor your organization employees.
                </p>
            </div>

            {/* Employee Directory */}
            <div className="employee-directory">

                <div className="directory-top">
                    <h1 className="directory-head">
                        Employee Directory
                    </h1>

                    <p className="directory-para">
                        View and manage all your employees
                    </p>

                    <button
                        className="add-employee-btn"
                        onClick={() => navigate("/add-employee")}
                    >
                        + Add Employee
                    </button>

                    {/* Search Bar */}
                    <div className="employee-search">
                        <input
                            type="text"
                            placeholder="Search employees by name or ID..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>

                {/* Employee Table */}
                <div className="employee-table-container">

                    <table className="employees-table">

                        <thead>
                            <tr>
                                <th>Employee ID</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Department</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredEmployees.length > 0 ? (
                                filteredEmployees.map((employee) => (
                                    <tr key={employee.id}>
                                        <td>{employee.id}</td>
                                        <td>{employee.name}</td>
                                        <td>{employee.email}</td>
                                        <td>{employee.department}</td>

                                        <td>
                                            <span
                                                className={`employee-status ${employee.status === "Active"
                                                        ? "status-active"
                                                        : "status-leave"
                                                    }`}
                                            >
                                                {employee.status}
                                            </span>
                                        </td>

                                        <td>
                                            <button
                                                className="view-btn"
                                                onClick={() => navigate(`/employee-details/${employee.id}`)}
                                            >
                                                View
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6">
                                        No employees found
                                    </td>
                                </tr>
                            )}
                        </tbody>

                    </table>

                </div>
            </div>
        </div>
    );
}

export default Employees;
