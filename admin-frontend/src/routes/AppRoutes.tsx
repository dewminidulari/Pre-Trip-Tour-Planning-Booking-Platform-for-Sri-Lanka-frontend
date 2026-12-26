import { Routes, Route, Navigate } from "react-router-dom";
import AdminLayout from "../layouts/AdminLayout";
import EmployeeRegisterPage from "../pages/EmployeeRegisterPage";

import LoginPage from "../pages/LoginPage";
import UserSignupPage from "../pages/UserSignupPage";

import Activities from "../pages/Activities";
import Bookings from "../pages/Bookings";
import Dashboard from "../pages/Dashboard";
import Destinations from "../pages/Destinations";
import Hotels from "../pages/Hotels";
import Payments from "../pages/Payments";
import Transport from "../pages/Transport";
import Users from "../pages/Users";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* Public Auth Routes */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<UserSignupPage />} />
      <Route path="/employee/register" element={<EmployeeRegisterPage />} />

      {/* Admin Layout (TEMP UI CHECK - restore RoleRoute later) */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="bookings" element={<Bookings />} />
        <Route path="hotels" element={<Hotels />} />
        <Route path="transport" element={<Transport />} />
        <Route path="activities" element={<Activities />} />
        <Route path="destinations" element={<Destinations />} />
        <Route path="payments" element={<Payments />} />
        <Route path="users" element={<Users />} />
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

// import { Routes, Route, Navigate } from "react-router-dom";
// import AdminLayout from "../layouts/AdminLayout";
// import RoleRoute from "./RoleRoute";
// import EmployeeRegisterPage from "../pages/EmployeeRegisterPage";

// import LoginPage from "../pages/LoginPage";
// import UserSignupPage from "../pages/UserSignupPage";

// import Activities from "../pages/Activities";
// import Bookings from "../pages/Bookings";
// import Dashboard from "../pages/Dashboard";
// import Destinations from "../pages/Destinations";
// import Hotels from "../pages/Hotels";
// import Payments from "../pages/Payments";
// import Transport from "../pages/Transport";
// import Users from "../pages/Users";

// export default function AppRoutes() {
//   return (
//     <Routes>
//       <Route path="/" element={<Navigate to="/login" replace />} />

//       {/* Public Auth Routes */}
//       <Route path="/login" element={<LoginPage />} />
//       <Route path="/signup" element={<UserSignupPage />} />
//       <Route path="/employee/register" element={<EmployeeRegisterPage />} />

//       {/* Admin Layout */}
//       <Route
//         path="/admin"
//         element={
//           <RoleRoute
//             allowedRoles={[
//               "SUPER_ADMIN",
//               "HOTEL_MANAGER",
//               "TRANSPORT_EMPLOYEE",
//               "ACTIVITY_MANAGER",
//             ]}
//           >
//             <AdminLayout />
//           </RoleRoute>
//         }
//       >
//         <Route index element={<Navigate to="dashboard" replace />} />
//         <Route path="dashboard" element={<Dashboard />} />
//         <Route path="bookings" element={<Bookings />} />

//         <Route
//           path="hotels"
//           element={
//             <RoleRoute allowedRoles={["SUPER_ADMIN", "HOTEL_MANAGER"]}>
//               <Hotels />
//             </RoleRoute>
//           }
//         />

//         <Route
//           path="transport"
//           element={
//             <RoleRoute allowedRoles={["SUPER_ADMIN", "TRANSPORT_EMPLOYEE"]}>
//               <Transport />
//             </RoleRoute>
//           }
//         />

//         <Route
//           path="activities"
//           element={
//             <RoleRoute allowedRoles={["SUPER_ADMIN", "ACTIVITY_MANAGER"]}>
//               <Activities />
//             </RoleRoute>
//           }
//         />

//         <Route
//           path="destinations"
//           element={
//             <RoleRoute allowedRoles={["SUPER_ADMIN"]}>
//               <Destinations />
//             </RoleRoute>
//           }
//         />

//         <Route
//           path="payments"
//           element={
//             <RoleRoute allowedRoles={["SUPER_ADMIN"]}>
//               <Payments />
//             </RoleRoute>
//           }
//         />

//         <Route
//           path="users"
//           element={
//             <RoleRoute allowedRoles={["SUPER_ADMIN"]}>
//               <Users />
//             </RoleRoute>
//           }
//         />
//       </Route>

//       <Route path="*" element={<Navigate to="/login" replace />} />
//     </Routes>
//   );
// }
