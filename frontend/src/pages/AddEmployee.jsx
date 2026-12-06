import "./AddEmployee.css"
function AddEmployee (){
return(<>
<div className="add-employee-page">
    <h1 className="add-employee-header">Add New Employee</h1>
    <p className="add-employee-para">Enter employee details below.</p>
    <form  className="employee-form">
        <div className="form-group">
            <label>Employee ID</label>
        </div>
    </form>
</div>

</>)
}
export default AddEmployee;