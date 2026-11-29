import "./QuickActions.css"
function QuickActions(){
    return (<>
     <div className="quick-actions">

            <h2>Quick Actions</h2>
            <p>Manage your organization easily</p>
            <div className="action-container">

    <div className="action-card">
        <UserPlus className="action-icon" />
        <h3>Add Employee</h3>
        <p>Register a new employee</p>
    </div>
     <div className="action-card">
        <CalendarCheck className="action-icon" />
        <h3>Manage Attendance</h3>
        <p>Track employee attendance</p>
    </div>

    </div>

        </div>
    </>)

}
export default QuickActions;