import "./QuickActions.css"
import { UserPlus, CalendarCheck, ChartColumn } from "lucide-react";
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
 <div className="action-card">
        <ChartColumn className="action-icon" />
        <h3>View Reports</h3>
        <p>Check organization reports</p>
    </div>
    </div>

        </div>
    </>)

}
export default QuickActions;