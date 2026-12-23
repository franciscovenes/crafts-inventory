import styles from "./Badge.module.css";

export default function StatusBadge({
  children,
}: {
  children: React.ReactNode;
}) {
  return <span className={styles.container}>{children}</span>;
}
