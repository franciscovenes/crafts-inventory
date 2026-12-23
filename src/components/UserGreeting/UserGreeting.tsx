import styles from "./UserGreeting.module.css";

import { useAuth } from "../../features/auth/AuthenticationContext";

export default function UserGreeting() {
  const authContext = useAuth();

  const { currentUser } = authContext;
  if (currentUser === null) return null;

  return (
    <div className={styles.container}>
      <span>
        Hello, <strong>{currentUser.displayName}</strong>!
      </span>
      <div className={styles.roleBadge}>{currentUser.role}</div>
    </div>
  );
}
