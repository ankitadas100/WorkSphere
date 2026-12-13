import "./EditEmployee.css"
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
function EditEmployee({ employees, setEmployees }) {
    const { id } = useParams();
    const navigate = useNavigate();
    const employee = employees.find((emp) => emp.id === id)
    const [updatedEmployee, setUpdatedEmployee] = useState(employee);
    const handleChange = (e) => {
        const{name,value}=e.target
         setUpdatedEmployee({
        ...updatedEmployee,
        [name]: value
         })
    }

    return (<>
        <div className="edit-employee-page">
            <div className="edit-employee-heading">Edit Employee</div>
            <p className="edit-employee-para">Update employee information below.</p>
            <form className="edit-employee-form" >
                <label>Employee Id</label>

            </form>
        </div>
    </>)
}
export default EditEmployee;