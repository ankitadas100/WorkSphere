import "./EditEmployee.css"
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
function EditEmployee({ employees, setEmployees }) {
    const { id } = useParams();
    const navigate = useNavigate();
    const employee = employees.find((emp) => emp.id === id)
    const [updatedEmployee, setUpdatedEmployee] = useState(employee);
    const handleChange = (e) => {
        const { name, value } = e.target
        setUpdatedEmployee({
            ...updatedEmployee,
            [name]: value
        })
    }
    const handleSubmit = (e) => {
        e.preventDefault();
        setEmployees((prevEmployees) =>
            prevEmployees.map((emp) =>
                emp.id === id ? updatedEmployee : emp
            )
        );

        alert("Employee updated successfully!");

        navigate(`/employee-details/${id}`);
    }

    return (<>
        <div className="edit-employee-page">
            <div className="edit-employee-heading">Edit Employee</div>
            <p className="edit-employee-para">Update employee information below.</p>
            <form className="edit-employee-form" onSubmit={handleSubmit} >
                <label>Employee Id</label>
                <input
                    placeholder="enter employee id"
                    type="text"
                    name="id"
                    value={updatedEmployee.id}
                    disabled
                />
                <label>Full Name</label>
                <input
                    placeholder="enter full name"
                    type="text"
                    name="name"
                    value={updatedEmployee.name}
                    onChange={handleChange}
                />
                <label>Email</label>
                <input
                    type="text"
                    name="email"
                    placeholder="enter email"
                    value={updatedEmployee.email}
                    onChange={handleChange}
                />
                <label>Deapatment</label>
                <input
                    type="text"
                    name="department"
                    placeholder="enter your Department"
                    value={updatedEmployee.department}
                    onChange={handleChange}
                />
                <label>Status</label>

                <select
                    name="status"
                    value={updatedEmployee.status}
                    onChange={handleChange}
                >
                    <option value="Active">Active</option>
                    <option value="On Leave">On Leave</option>
                </select>
                <button type="submit">
                    Save Changes
                </button>
            </form>
        </div>
    </>)
}
export default EditEmployee;