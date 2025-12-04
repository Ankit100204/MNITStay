import { useUser } from "@clerk/clerk-react";
import { Navigate } from "react-router-dom";
import api from "../api/axios";
import { useEffect, useState } from "react";

function RootRedirect() {
  const { user, isLoaded } = useUser();
  const [role, setRole] = useState(null);

  useEffect(() => {
    if (!isLoaded) return;

    // If not signed in → sign in page
    if (!user) {
      setRole("no-user");
      return;
    }

    const email = user.primaryEmailAddress?.emailAddress;

    // 1️⃣ Admin check
    if (email === "2023ucp1594@mnit.ac.in") {
      setRole("admin");
      return;
    }

    // 2️⃣ Student existence check
    api
      .get(`/students/clerk/${user.id}/exists`)
      .then((res) => {
        if (res.data.exists) setRole("student");
        else setRole("new-student");
      })
      .catch(() => setRole("new-student"));
  }, [user, isLoaded]);

  // Wait
  if (!isLoaded || role === null) return <h2>Loading...</h2>;

  // Not logged in
  if (role === "no-user") return <Navigate to="/sign-in" />;

  // Admin
  if (role === "admin") return <Navigate to="/admin-dashboard" />;

  // Existing Student
  if (role === "student") return <Navigate to="/student" />;

  // New Student
  if (role === "new-student") return <Navigate to="/student/create-profile" />;

  return <h3>Error: Unknown state</h3>;
}

export default RootRedirect;
