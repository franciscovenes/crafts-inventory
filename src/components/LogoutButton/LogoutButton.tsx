import { Power } from "lucide-react";
import styles from "./LogoutButton.module.css";
import { useAuth } from "../../features/auth/AuthenticationContext";
import { useNavigate } from "react-router-dom";

export default function LogoutButton({
  variant = "header",
}: {
  variant?: "header" | "sidebar";
}) {
  const navigate = useNavigate();

  const authContext = useAuth();

  const { logoutUser } = authContext;

  const handleLogout = async () => {
    await logoutUser();
    navigate("/login");
  };

  return (
    <button
      type="button"
      className={`${styles.container} ${styles[variant]}`}
      onClick={handleLogout}
    >
      <Power />
      <span>Logout</span>
    </button>
  );
}
