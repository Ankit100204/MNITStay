import { useUser } from "@clerk/clerk-react";
import { Navigate } from "react-router-dom";

function AdminRoute({ children }) {
  const { user, isLoaded } = useUser();

  if (!isLoaded) return <h2>Loading...</h2>;
  if (!user) return <Navigate to="/sign-in" />;

  const email = user.primaryEmailAddress?.emailAddress;

  // Allow only this email as Admin
  if (email !== "2023ucp1594@mnit.ac.in") {
    return <Navigate to="/student" />; // ❗ Redirect non-admins to student area
  }

  return children;
}

export default AdminRoute;
