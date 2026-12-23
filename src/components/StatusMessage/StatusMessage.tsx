import type React from "react";
import type { StatusMessageVariant } from "./constants";
import styles from "./StatusMessage.module.css";

export default function StatusMessage({
  children,
  variant,
  mobile = false,
}: {
  children: React.ReactNode;
  variant: StatusMessageVariant;
  mobile?: boolean;
}) {
  return (
    <div
      className={`${styles.container} ${styles[variant]} ${mobile ? styles.mobileOnly : ""}`}
    >
      {children}
    </div>
  );
}
