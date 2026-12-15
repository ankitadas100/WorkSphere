
import { useState } from "react";
import "./EmployeeDetails.css"
import { useParams, useNavigate } from "react-router-dom";
function EmployeeDetails({ employees, setEmployees }) {

    const { id } = useParams();
    const navigate = useNavigate();
    const employee = employees.find((emp) => emp.id === id);
    const handleDelete = () => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this employee?"
        );
        if (confirmDelete) {
            setEmployees((prevEmployees) =>
                prevEmployees.filter((emp) => emp.id !== id)
            );

            alert("Employee deleted successfully!");
            navigate("/employees");
        }
    }
    if (!employee) {
        return (<>
            <div className="employee-details-page">
                <h1 className="employee-details-h1">Employee Not found</h1>
                <button className=" employee-details-button" onClick={() => navigate("/employees")}>
                    Back to Employees
                </button>
            </div>
        </>)
    }
    return (<>
        <div className="employee-details-page">
            <h1 className="employee-details-header">Employee Deatils</h1>
            <p className="employee-details-para">View complete information about an employee.</p>
            <div className="employee-infoormation">
                <h2 className="employee name">{employee.name}</h2>
                <p><strong>Employee ID:</strong> {employee.id}</p>
                <p><strong>Email:</strong> {employee.email}</p>
                <p><strong>Department:</strong> {employee.department}</p>
                <p><strong>Status:</strong> {employee.status}</p>
            </div>
            <div className="employee-details-actions">
                <button
                    className="edit-employee-btn"
                    onClick={() => navigate(`/edit-employee/${employee.id}`)}
                >
                    Edit Employee
                </button>

                <button
                    className="employee-details-button"
                    onClick={() => navigate("/employees")}
                >
                    Back to Employees
                </button>
                <button
                    className="delete-employee-btn"
                    onClick={handleDelete}
                >
                    Delete Employee
                </button>
            </div>
        </div>

    </>)
}
export default EmployeeDetails;