import styles from "./Home.module.css";
import { Await, Link, useLoaderData } from "react-router-dom";
import { Suspense } from "react";
import PageLayout from "../../layouts/PageLayout/PageLayout";
import InventoryTable from "../../features/inventory/components/InventoryTable/InventoryTable";
import InventoryCards from "../../features/inventory/components/InventoryCards/InventoryCards";
import { ArrowRight } from "lucide-react";
import type { homePageLoader } from "./Home.loader";

export default function Home() {
  const { recentItemsPromise } = useLoaderData<typeof homePageLoader>();

  return (
    <PageLayout title="Dashboard">
      <section className={styles.section}>
        <h2>Recent Items</h2>
        <Suspense fallback={<p>Loading...</p>}>
          <Await resolve={recentItemsPromise}>
            {({ items }) => {
              const mobileRecentItems = items.slice(0, 3);
              return (
                <>
                  <InventoryTable items={items} />
                  <InventoryCards items={mobileRecentItems} />
                </>
              );
            }}
          </Await>
        </Suspense>
        <Link className={styles.allItems} to="/inventory">
          See all items
          <ArrowRight />
        </Link>
      </section>
    </PageLayout>
  );
}
