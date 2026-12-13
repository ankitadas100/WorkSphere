import "./EditEmployee.css"
function EditEmployee(){
    return(<>
    <div className="edit-employee-page">
        <div className="edit-employee-heading">Edit Employee</div>
        <p className="edit-employee-para">Update employee information below.</p>
        <form  className="edit-employee-form" >
            <label>Employee Id</label>
        </form>
    </div>
    </>)
}
export default EditEmployee;