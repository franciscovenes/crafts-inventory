import { CATEGORY_TO_DISPLAY } from "../../constants";
import styles from "./CategoriesMenu.module.css";

export default function CategoriesMenu() {
  return (
    <nav className={styles.navigation}>
      <ul>
        {Object.entries(CATEGORY_TO_DISPLAY).map(([key, label]) => (
          <li key={key}>
            <a href={`#${key}`}>{label.plural}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
