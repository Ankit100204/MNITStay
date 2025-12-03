import { useUser } from "@clerk/clerk-react";
import { Navigate } from "react-router-dom";

function AdminRoute({ children }) {
  const { user, isLoaded } = useUser();

  // Wait for Clerk to load
  if (!isLoaded) return <div>Loading...</div>;

  // If not logged in → redirect to sign-in
  if (!user) return <Navigate to="/sign-in" />;

  // Check admin role
  const role = user.publicMetadata.role;

  if (role !== "admin") {
    alert("Unauthorized. Admins only.");
    return <Navigate to="/sign-in" />;
  }

  return children;
}

export default AdminRoute;
