import type { InventoryListItem } from "../../inventoryService";
import Badge from "../Badge/Badge";
import styles from "./InventoryCards.module.css";
import { Link } from "react-router-dom";

export default function InventoryCards({
  items,
}: {
  items: InventoryListItem[];
}) {
  return (
    <ul className={styles.container}>
      {items.map(({ id, model, artisan, type, price, state }) => (
        <li key={id}>
          <article className={styles.card}>
            <h3>{model}</h3>
            <p className={styles.meta}>{type}</p>
            <p className={styles.meta}>{artisan}</p>
            <p className={styles.price}>{price} €</p>
            <div className={styles.cardFooter}>
              <Badge>{state}</Badge>
              <Link to={`/inventory/${id}`}>View item →</Link>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
