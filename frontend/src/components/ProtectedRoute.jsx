import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("jwtToken");

  // agar token nahi hai → login bhej do
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // agar token hai → jo page hai wo dikhao
  return children;
};

export default ProtectedRoute;
