import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { ADMIN_TOKEN_KEY } from "../services/adminAuthApi";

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

function getDefaultRouteForRole(role: AppRole | null): string {
  switch (role) {
    case "SUPER_ADMIN":
      return "/admin/dashboard";
    case "HOTEL_MANAGER":
      return "/admin/hotels";
    case "TRANSPORT_EMPLOYEE":
      return "/admin/transport";
    case "ACTIVITY_MANAGER":
      return "/admin/activities";
    case "USER":
      return "/home";
    default:
      return "/login";
  }
}

export default function RoleRoute({ allowedRoles, children }: RoleRouteProps) {
  const location = useLocation();

  const token =
    localStorage.getItem("token") || localStorage.getItem(ADMIN_TOKEN_KEY);
  const role = localStorage.getItem("userRole") as AppRole | null;

  if (!token) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  if (!role || !allowedRoles.includes(role)) {
    const fallbackRoute = getDefaultRouteForRole(role);

    if (fallbackRoute === location.pathname) {
      return <Navigate to="/login" replace />;
    }

    return <Navigate to={fallbackRoute} replace />;
  }

  return <>{children}</>;
}
