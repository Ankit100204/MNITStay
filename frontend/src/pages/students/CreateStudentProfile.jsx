import { useState, useEffect } from "react";
import { useUser } from "@clerk/clerk-react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

function CreateStudentProfile() {
  const { user, isLoaded } = useUser();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  });

  // ⭐ Set form values only when Clerk is loaded
  useEffect(() => {
    if (isLoaded && user) {
      setForm({
        name: user.fullName || "",
        email: user.primaryEmailAddress?.emailAddress || "",
        phone: "",
      });
    }
  }, [isLoaded, user]);

  // ⭐ Check if student has profile → if yes, redirect
  useEffect(() => {
    if (!isLoaded || !user) return;

    api.get(`/students/clerk/${user.id}/exists`)
      .then((res) => {
        if (res.data.exists) {
          navigate("/student");
        }
      })
      .catch(() => {});
  }, [isLoaded, user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email) {
      alert("Name and Email cannot be empty!");
      return;
    }

    try {
      const res = await api.post("/students/create-profile", {
        ...form,
        clerkId: user.id,
      });

      if (res.data.success || res.data.alreadyExists) {
        navigate("/student");
      }
    } catch (err) {
      console.log(err);
      alert("Failed to create profile");
    }
  };

  if (!isLoaded) return <h2>Loading...</h2>;

  return (
    <div style={{ padding: "40px" }}>
      <h1>Create Student Profile</h1>

      <form
        onSubmit={handleSubmit}
        style={{ maxWidth: "400px", display: "flex", flexDirection: "column" }}
      >
        <label>Name</label>
        <input
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <label>Email</label>
        <input
          value={form.email}
          disabled    // ⭐ email should NEVER be editable
        />

        <label>Phone</label>
        <input
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />

        <button style={{ marginTop: "15px", padding: "10px" }}>
          Create Profile
        </button>
      </form>
    </div>
  );
}

export default CreateStudentProfile;
