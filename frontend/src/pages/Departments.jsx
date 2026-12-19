import "./Departments.css"
function Department(){
    const [departments, setDepartments] = useState([])
return(<>
<div className="departments-page">
    <h1 className="departments-heading">
        Department Management
    </h1>
     <p className="departments-description">
                Manage your organization's departments.
            </p>
</div>
</>)
}
export default Department;