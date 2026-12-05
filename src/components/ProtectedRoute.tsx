import { Navigate, Outlet, useLocation } from "react-router-dom";

const ProtectedRoute = () => {
  const location = useLocation();

  let itemName = "office";
  let path = "/start";
  if (location.pathname === "/laundry") {
    itemName = "laundry";
    path = "/office";
  } else if (location.pathname === "/gym") {
    itemName = "gym";
    path = "/laundry";
  }
  const isAuthenticated = window.sessionStorage.getItem(itemName) === "true";

  if (!isAuthenticated) {
    // Redirect to Previous page, saving the current location to return after login
    return <Navigate to={path} state={{ from: location }} replace />;
  }

  // Render nested child routes
  return <Outlet />;
};

export default ProtectedRoute;
