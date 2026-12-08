import "./AddEmployee.css"
import { useState } from "react";
function AddEmployee() {
    const [Employee, setEmployee] = useState({
        id: " ",
        name: " ",
        email: " ",
        Department: " ",
        status: "Active"
    })
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("New Employee:", employee);

        alert("Employee added successfully!");
        setEmployee({
            id: "",
            name: "",
            department: "",
            email: "",
            status: "Active"
        });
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
                        value={Employee.id}
                        onChange={(e) =>
                            setEmployee({ ...Employeemployee, id: e.target.value })
                        }
                    />
                </div>
                <div className="form-group">
                    <label>Full  Name </label>
                    <input type="text" placeholder="enter employee name " />
                </div>
                <div className="form-group">
                    <label>Department</label>
                    <input type="text" placeholder="enter your department" />
                </div>
                <div className="form-group">
                    <label>Email</label>
                    <input type="email" placeholder="enter your email" />
                </div>
                <div className="form-group">
                    <label> status</label>
                    <select>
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