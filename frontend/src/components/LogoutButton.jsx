import { useNavigate } from "react-router-dom";

export default function LogoutButton() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token"); // remove token
    alert("Logged out!");
    navigate("/login"); // redirect to login page
  };

  return (
    <button onClick={handleLogout}>
      Logout
    </button>
  );
}
