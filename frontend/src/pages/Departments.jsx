import "./Departments.css"
function Department(){
    const [departments, setDepartments] = useState([
         {
        id: 1,
        name: "IT",
        manager: "Rahul Sharma",
        employees: 25
    },
    ])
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