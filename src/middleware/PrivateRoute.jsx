import { useContext } from "react";
import { AuthContext } from "../components/context/AuthContext";
import { Navigate } from "react-router-dom";

const PrivateRoute = ({ children }) => {
  const { profile, loading } = useContext(AuthContext);
  if (loading) return <div>Loading...</div>;
  if (!profile) return <Navigate to="/login" />;
  return children;
};

export default PrivateRoute;
