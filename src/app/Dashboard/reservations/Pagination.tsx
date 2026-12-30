"use client";

import styles from "../page.module.css";
import { useRouter } from "next/navigation";

function Pagination({
  page,
  totalPages,
  search,
}: {
  page: number;
  totalPages: number;
  search?: string;
}) {
  const router = useRouter();

  function navigateToPage(nextPage: number) {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    params.set("page", String(nextPage));
    router.push(`?${params.toString()}`);
  }

  return (
    <nav className={styles.paginationFooter} aria-label="Reservations pages">
      <p className={styles.paginationSummary}>
        Page <strong>{page}</strong> of <strong>{totalPages}</strong>
      </p>
      <div className={styles.paginationControls}>
        <button
          className={styles.paginationButton}
          type="button"
          disabled={page <= 1}
          onClick={() => navigateToPage(page - 1)}
          aria-label="Go to previous page"
        >
          <span aria-hidden="true">←</span> Previous
        </button>
        <span className={styles.paginationCurrent} aria-current="page">
          {page}
        </span>
        <button
          className={styles.paginationButton}
          type="button"
          disabled={page >= totalPages}
          onClick={() => navigateToPage(page + 1)}
          aria-label="Go to next page"
        >
          Next <span aria-hidden="true">→</span>
        </button>
      </div>
    </nav>
  );
}

export default Pagination;
