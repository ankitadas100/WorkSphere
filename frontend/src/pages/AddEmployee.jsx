import "./AddEmployee.css"
import { useState } from "react";
import { useNavigate } from "react-router-dom";
function AddEmployee({ setEmployees }) {
    const navigate = useNavigate();
    const [employee, setEmployee] = useState({
        id: "",
        name: "",
        email: "",
        department: "",
        status: "Active"
    })
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!employee.id.trim() || !employee.name.trim() || !employee.department.trim() || !employee.email.trim()) {
            alert("Please fill in all fields!");
            return;
        }
        setEmployees((prevEmployees) => [
            ...prevEmployees,
            employee
        ]);

        alert("Employee added successfully!");
        // console.log("New Employee:", employee);

        // alert("Employee added successfully!");
        setEmployee({
            id: "",
            name: "",
            department: "",
            email: "",
            status: "Active"
        });
        navigate("/employees");
    }
    return (<>
        <div className="add-employee-page">
            <h1 className="add-employee-header">Add New Employee</h1>
            <p className="add-employee-para">Enter employee details below.</p>
            <form className="employee-form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Employee ID</label>
                    <input
                        type="text"
                        placeholder="Enter employee ID"
                        value={employee.id}
                        onChange={(e) =>
                            setEmployee({ ...employee, id: e.target.value })
                        }
                    />
                </div>
                <div className="form-group">
                    <label>Full  Name </label>
                    <input type="text"
                        placeholder="enter employee name "
                        value={employee.name}
                        onChange={(e) => {
                            setEmployee({ ...employee, name: e.target.value })
                        }} />
                </div>
                <div className="form-group">
                    <label>Department</label>
                    <input type="text"
                        placeholder="enter your department"
                        value={employee.department}
                        onChange={(e) => {
                            setEmployee({ ...employee, department: e.target.value })
                        }} />
                </div>
                <div className="form-group">
                    <label>Email</label>
                    <input type="email"
                        placeholder="enter your email"
                        value={employee.email}
                        onChange={(e) => {
                            setEmployee({ ...employee, email: e.target.value })
                        }} />
                </div>
                <div className="form-group">
                    <label>Status</label>

                    <select
                        value={employee.status}
                        onChange={(e) =>
                            setEmployee({ ...employee, status: e.target.value })
                        }
                    >
                        <option value="Active">Active</option>
                        <option value="On Leave">On Leave</option>
                    </select>
                </div>
                <button type="submit" className="save-employee-btn">
                    Save Employee
                </button>

            </form>
        </div>

    </>)
}
export default AddEmployee;