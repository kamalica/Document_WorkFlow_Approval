// App.jsx
import { Routes, Route } from 'react-router-dom';
import Register from './Components/Register';
import Login from './Components/Login';
import Assign from './Components/Admin/Assign';
import Map from './Components/Admin/Map';
import User from './Components/Admin/Users';
import PrivateRoute from './PrivateRoute';
import AdminDashboardLayout from './Components/Admin/DashBoard';
import Delete from './Components/Admin/DeleteUser'
import ManagerLayout from './Components/Manager/ManagerLayout';
import ViewEmployee from './Components/Manager/ViewEmployee';
import EmployeeLayout from './Components/Employee/EmployeeLayout';
import EmployeeUpload from './Components/Employee/EmployeeUpload';
import EmployeeDocuments from './Components/Employee/GetDocuments';
import ManagerReview from './Components/Manager/DocReview';
import Unauthorized from './Components/unAuthorized';
import AdminMappingView from './Components/Admin/ViewMappings';
import AdminHome from './Components/Admin/AdminHome';
import EmployeeHome from './Components/Employee/EmployeeHome';
import ManagerHome from './Components/Manager/ManagerHome';

const App = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Register />} />
      <Route path="/login" element={<Login />} />

      {/* Admin Dashboard Layout with nested routes */}
      <Route
        path="/admin"
        element={
          <PrivateRoute element={AdminDashboardLayout} allowedRoles={['admin']} />
        }
      >
        <Route index element={<AdminHome />} />
        <Route path="assign" element={<Assign />} />
        <Route path="map" element={<Map />} />
        <Route path="users" element={<User />} />
        <Route path="delete" element={<Delete/>}/>
        <Route path="mapview" element={<AdminMappingView />} />
      </Route>

      <Route
        path="/manager"
        element={
          <PrivateRoute element={ManagerLayout} allowedRoles={['manager']} />
        }
      >
        <Route index element={< ManagerHome/>} />
        <Route path="team" element={<ViewEmployee />} />
        <Route path="review" element={<ManagerReview />} />
      </Route>

      <Route
        path="/Employee"
        element={
          <PrivateRoute element={EmployeeLayout} allowedRoles={['employee']} />
        }
      >
        <Route index element={<EmployeeHome />} />
        <Route path="upload" element={<EmployeeUpload />} />
        <Route path="getDocs" element={<EmployeeDocuments/>}/>
      </Route>

      

      {/* Unauthorized Page */}
      <Route path="/unauthorized" element={<Unauthorized />} />
    </Routes>
  );
};

export default App;
