import "./Departments.css"
import { useState } from "react";
function Department() {
    const [departments, setDepartments] = useState([
        {
            id: 1,
            name: "IT",
            manager: "Rahul Sharma",
            employees: 25
        },
        {
            id: 2,
            name: "HR",
            manager: "Priya Das",
            employees: 10
        },
        {
            id: 3,
            name: "Finance",
            manager: "Arjun Roy",
            employees: 15
        },
        {
            id: 4,
            name: "Marketing",
            manager: "Sneha Paul",
            employees: 12
        }
    ])
    const [showForm, setShowForm] = useState(false);
    const [newDepartment, setNewDepartment] = useState({
        name: "",
        manager: "",
        employees: ""
    });
    const handleAddDepartment = () => {
        const department = {
           id: editingId ?? Date.now(),
            name: newDepartment.name,
            manager: newDepartment.manager,
            employees: Number(newDepartment.employees)
        }
        // setDepartments([...departments, department]);
        if (editingId !== null) {
             setDepartments(
                departments.map((dept) =>
            dept.id === editingId ? department : dept
        )
             )
        }
        setNewDepartment({
            name: "",
            manager: "",
            employees: "",
        });
        setShowForm(false);
    }
    const handleDeleteDepartment = (id) => {
        const confirmDelete = window.confirm(
            "Are you Sure to delet this deprtament?"
        )
        if (confirmDelete) {
            setDepartments(
                departments.filter((dept) => dept.id !== id)
            );
        }
    }
    const [editingId, setEditingId] = useState(null);
    const handleEditDepartment=(edit)=>{
        setEditingId(dept.id);
  setNewDepartment({
        name: dept.name,
        manager: dept.manager,
        employees: dept.employees
    });
     setShowForm(true);

    }
    return (<>
        <div className="departments-page">
            <h1 className="departments-heading">
                Department Management
            </h1>
            <p className="departments-description">
                Manage your organization's departments.
            </p>
            <button
                className="add-department-btn"
                onClick={() => setShowForm(true)}
            >
                + Add Department
            </button>
            {showForm && (
                <div className="department-form">
                    <h2>Add New Department</h2>
                    <div className="dep-form-group">
                        <label>Department Name</label>
                        <input
                            type="text"
                            placeholder="enter your department name"
                            value={newDepartment.name}
                            onChange={(e) => {
                                setNewDepartment({
                                    ...newDepartment,
                                    name: e.target.value
                                })
                            }}
                        />
                    </div>
                    <div className="dep-form-group">
                        <label>Department Manager</label>
                        <input type="text"
                            placeholder="enter your manager name"
                            value={newDepartment.manager}
                            onChange={(e) => {
                                setNewDepartment({
                                    ...newDepartment,
                                    manager: e.target.value
                                })
                            }}
                        />
                    </div>
                    <div className="dep-form-group">
                        <label>Total Employees</label>
                        <input
                            type="number"
                            placeholder="Enter total employees"
                            value={newDepartment.employees}
                            onChange={(e) =>
                                setNewDepartment({
                                    ...newDepartment,
                                    employees: e.target.value
                                })
                            }
                        />
                    </div>
                    <div className="form-actions">
                        <button type="button"
                            className="save-btn"
                            onClick={handleAddDepartment}
                        >save Department</button>
                        <button
                            type="button"
                            className="cancel-btn"
                            onClick={() => setShowForm(false)}
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            )}
            <div className="departments-table-container">
                <table className="departments-table">
                    <thead>
                        <tr>
                            <th>Departments Name</th>
                            <th> Manager</th>
                            <th>Total Employees</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {departments.map((dept) => (
                            <tr key={dept.id}>
                                <td>{dept.name}</td>
                                <td>{dept.manager}</td>
                                <td>{dept.employees}</td>
                                <td>
                                    <button className="edit-btn"
                                    onClick={()=>handleEditDepartment(dept)}>Edit</button>
                                    <button className="delete-btn"
                                    onClick={() => handleDeleteDepartment(dept.id)}
                                    >Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    </>)
}
export default Department;