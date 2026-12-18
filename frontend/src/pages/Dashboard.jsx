import EmployeeCharts from "./EmployeeCharts";
import RecentEmployees from "./RecentEmployees";
import QuickActions from "./QuickActions";
import "./Dashboard.css"
import {
    Users,
    UserCheck,
    CalendarDays,
    Building2,

} from "lucide-react";
function Dashboard({ employees }) {
    const totalDepartments = new Set(
        employees.map((emp) => emp.department)
    ).size;
    const presentToday = employees.filter(
    (emp) => emp.status === "Active"
).length;
    return (<>
        <div className="dashboard">
            <h1 className="header">Welcome back, Admin!</h1>
            <p className="dashobard-para">Here's what's happening with your organization today.</p>
            <div className="card">
                <div className="dashboard-card">
                    <UserCheck className="card-icon" />
                    <h3>Total Employees</h3>
                    <h2>{employees.length}</h2>
                    <p>+12 this month</p>
                </div>
                <div className="dashboard-card">
                    < CalendarDays className="card-icon" />
                    <h3>present Today</h3>
                   <h2>{presentToday}</h2>
                    <p>Currently on leave</p>
                </div>
                <div className="dashboard-card">
                    <Building2 className="card-icon" />
                    <h3>Departments</h3>
                   <h2>{totalDepartments}</h2>
                    <p>Across organization</p>
                </div>
            </div>
            <EmployeeCharts />
           <RecentEmployees employees={employees} />
            <QuickActions />

        </div>

    </>)
}
export default Dashboard;