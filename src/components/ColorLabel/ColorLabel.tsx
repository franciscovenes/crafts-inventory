import type React from "react";
import styles from "./ColorLabel.module.css";

export default function ColorLabel({
  hex_code,
  name,
}: {
  hex_code: string;
  name: string;
}) {
  return (
    <span className={styles.container}>
      <span
        className={styles.colorSwatch}
        style={{ "--color": hex_code } as React.CSSProperties}
        aria-hidden="true"
      />
      <span>{name}</span>
    </span>
  );
}
