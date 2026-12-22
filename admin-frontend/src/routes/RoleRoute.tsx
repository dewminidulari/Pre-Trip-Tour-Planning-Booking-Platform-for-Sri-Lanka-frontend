import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";

export type AppRole =
  | "USER"
  | "SUPER_ADMIN"
  | "TRANSPORT_EMPLOYEE"
  | "HOTEL_MANAGER"
  | "ACTIVITY_MANAGER";

interface RoleRouteProps {
  allowedRoles: AppRole[];
  children: ReactNode;
}

export default function RoleRoute({ allowedRoles, children }: RoleRouteProps) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("userRole") as AppRole | null;

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (!role || !allowedRoles.includes(role)) {
    if (role === "SUPER_ADMIN")
      return <Navigate to="/admin/dashboard" replace />;
    if (role === "HOTEL_MANAGER")
      return <Navigate to="/admin/hotels" replace />;
    if (role === "TRANSPORT_EMPLOYEE")
      return <Navigate to="/admin/transport" replace />;
    if (role === "ACTIVITY_MANAGER")
      return <Navigate to="/admin/activities" replace />;
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}
