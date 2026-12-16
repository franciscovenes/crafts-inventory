import { navigation } from "../../app/navigation";
import { NavLink } from "react-router-dom";
import styles from "./Sidebar.module.css";
import { X } from "lucide-react";
import AccountPanel from "../AccountPanel/AccountPanel";
import { useContext } from "react";
import { AuthenticationContext } from "../../features/auth/AuthenticationContext";

export default function Sidebar({
  className,
  isSidebarOpen,
  onClose,
}: {
  className?: string;
  isSidebarOpen: boolean;
  onClose: () => void;
}) {
  const authContext = useContext(AuthenticationContext);

  if (authContext === null) return null;
  const { currentUser } = authContext;

  if (currentUser === null) return null;

  return (
    <aside
      className={`${styles.container} ${className ?? ""} ${isSidebarOpen ? styles.open : ""}`}
    >
      <button type="button" className={styles.menuCloseBtn} onClick={onClose}>
        <X />
      </button>
      <nav className={styles.mainMenu} onClick={onClose}>
        {navigation.map((item) => {
          const { to, label } = item;
          const end = "end" in item ? item.end : false;
          if (
            !("requiredRole" in item) ||
            item.requiredRole === currentUser.role
          ) {
            return (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) => (isActive ? styles.active : "")}
              >
                {label}
              </NavLink>
            );
          }
        })}
      </nav>
      <AccountPanel />
    </aside>
  );
}
