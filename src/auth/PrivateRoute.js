import { Navigate } from "react-router-dom";
import { getToken } from "../utils/token";

export default function PrivateRoute({ children }) {
  return getToken() ? children : <Navigate to="/login" />;
}
