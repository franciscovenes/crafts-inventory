import { X } from "lucide-react";
import styles from "./SearchChip.module.css";
import type { SearchToken } from "./searchItemsUtils";

export default function SearchChip({
  token,
  onRemove,
  removalHint,
}: {
  token: SearchToken;
  onRemove: (tokenId: string) => void;
  removalHint: boolean;
}) {
  return (
    <span
      className={`${styles.chip} ${
        token.field === "color"
          ? token.isLight
            ? styles.lightColorChip
            : styles.colorChip
          : ""
      } 
      ${removalHint ? styles.removalHint : ""}`}
      style={
        token.field === "color" ? { "--chip-color": token.hex_code } : undefined
      }
    >
      <span>
        {token.type === "primitive"
          ? `${token.field} ${token.operator} ${token.value}`
          : `${token.field}: ${token.value}`}
      </span>
      <button
        type="button"
        onClick={() => onRemove(token.id)}
        aria-label={`Remove ${token.field} ${token.value}`}
      >
        <X />
      </button>
    </span>
  );
}
