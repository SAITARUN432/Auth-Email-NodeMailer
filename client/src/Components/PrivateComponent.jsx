import { Navigate } from "react-router-dom";

function PrivateComponent({ children }) {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/signUpwithEmail" replace />;
}
localStorage.getItem("token")

export default PrivateComponent;
