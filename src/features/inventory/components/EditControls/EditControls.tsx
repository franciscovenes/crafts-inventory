import styles from "./EditControls.module.css";

export default function EditControls({
  children,
  mobile = false,
}: {
  children: React.ReactNode;
  mobile?: boolean;
}) {
  return (
    <div className={`${styles.container} ${mobile ? styles.mobileOnly : ""}`}>
      {children}
    </div>
  );
}
