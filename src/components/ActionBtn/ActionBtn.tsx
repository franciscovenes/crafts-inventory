import type React from "react";
import styles from "./ActionBtn.module.css";
import { ACTION_BTN_VARIANT, type ActionBtnVariant } from "./constants";

export default function ActionBtn({
  children,
  variant = ACTION_BTN_VARIANT.SECONDARY,
  type = "button",
  ...props
}: {
  children: React.ReactNode;
  variant?: ActionBtnVariant;
  type?: "button" | "submit";
} & React.ComponentProps<"button">) {
  if (!styles[variant]) {
    throw new Error(`Unknown ActionBtn variant: "${variant}"`);
  }
  return (
    <button
      className={`${styles.container} ${styles[variant]}`}
      {...props}
      type={type}
    >
      {children}
    </button>
  );
}
