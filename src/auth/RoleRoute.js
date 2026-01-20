import { Navigate } from "react-router-dom";
import { getRole } from "../utils/token";

export default function RoleRoute({ role, children }) {
  return getRole() === role ? children : <Navigate to="../pages/Dashboard" />;
}
