import { Navigate } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";
import { useEffect, useState } from "react";
import api from "../api/axios";

function StudentRoute({ children }) {
  const { user, isLoaded } = useUser();
  const [allowed, setAllowed] = useState(null);

  useEffect(() => {
    if (!isLoaded || !user) return;

    const email = user?.primaryEmailAddress?.emailAddress || "";

    // 1️⃣ Admin should NOT access student pages
    if (email === "2023ucp1594@mnit.ac.in") {
      setAllowed("admin");
      return;
    }

    // 2️⃣ Check if student profile exists in backend
    api
      .get(`/students/clerk/${user.id}/exists`)
      .then((res) => {
        if (res.data.exists) {
          setAllowed(true); // valid student
        } else {
          setAllowed("create"); // new student → must create profile
        }
      })
      .catch(() => setAllowed("create"));
  }, [isLoaded, user]);

  // Still loading user or backend response
  if (!isLoaded || allowed === null) return <h2>Loading...</h2>;

  // 3️⃣ Admin trying to open student page → redirect
  if (allowed === "admin") {
    return <Navigate to="/admin-dashboard" />;
  }

  // 4️⃣ If student has no profile → redirect
  if (allowed === "create") {
    return <Navigate to="/student/create-profile" />;
  }

  // 5️⃣ Otherwise render protected student page
  return children;
}

export default StudentRoute;
