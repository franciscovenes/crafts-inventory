import { Outlet, useNavigate, useNavigation } from "react-router-dom";
import Header from "../../components/Header/Header";
import Sidebar from "../../components/Sidebar/Sidebar";
import styles from "./DashboardLayout.module.css";
import { useState, useContext, useEffect } from "react";
import { AuthenticationContext } from "../../features/auth/AuthenticationContext";

export default function DashboardLayout() {
  const navigation = useNavigation();
  const navigate = useNavigate();

  const authContext = useContext(AuthenticationContext);

  const currentUser = authContext?.currentUser ?? null;
  const isLoading = authContext?.isLoading ?? true;

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    if (!isLoading && !currentUser) {
      navigate("/login", { replace: true });
    }
  }, [isLoading, currentUser, navigate]);

  if (authContext === null || currentUser === null) return null;

  return (
    <div className={styles.container}>
      <Header className={styles.header} onOpen={() => setIsSidebarOpen(true)} />
      <Sidebar
        className={styles.sidebar}
        isSidebarOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      {isSidebarOpen && (
        <div
          className={styles.overlay}
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}

      <main className={styles.main}>
        {navigation.state === "loading" && <div>Loading...</div>}
        {/* Page content */}
        <Outlet />
      </main>
    </div>
  );
}
