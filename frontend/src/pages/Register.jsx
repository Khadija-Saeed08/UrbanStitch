import { useForm } from "react-hook-form";
import "./Auth.css"; // ✅ shared css
import api from "../utils/api";

export default function Register() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = async (data) => {
    try {
      await api.post("/auth/register", data);
      alert("User registered! You can now log in.");
      reset();
    } catch (err) {
      alert(err.response?.data?.message || "Error registering");
    }
  };

  return (
    <div className="auth-container">
      <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
        <h2>Create Account</h2>

        <input
          type="text"
          placeholder="Name"
          {...register("name", { required: "Name is required" })}
        />
        {errors.name && <span className="error">{errors.name.message}</span>}

        <input
          type="email"
          placeholder="Email"
          {...register("email", {
            required: "Email is required",
            pattern: { value: /^\S+@\S+$/i, message: "Invalid email" },
          })}
        />
        {errors.email && <span className="error">{errors.email.message}</span>}

        <input
          type="password"
          placeholder="Password"
          {...register("password", {
            required: "Password is required",
            minLength: { value: 6, message: "Password must be at least 6 chars" },
          })}
        />
        {errors.password && (
          <span className="error">{errors.password.message}</span>
        )}

        <button type="submit">Register</button>

        <p>
          Already have an account?{" "}
          <span className="auth-link" onClick={() => (window.location.href = "/login")}>
            Login here
          </span>
        </p>
      </form>
    </div>
  );
}
