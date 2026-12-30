import type { ReactNode } from "react";
import styles from "./bus.module.css";

type Props = {
  children: ReactNode;
};

function Bus({ children }: Props) {
  return (
    <div className={styles.bus}>
      <div className={styles.busFront}>
        <div className={styles.windshield}>
          <span className={styles.driverLabel}>DRIVER</span>
          <span
            className={styles.steeringWheel}
            aria-label="Driver position"
            role="img"
          >
            <span aria-hidden="true">✳</span>
          </span>
        </div>
        <span className={styles.frontLabel}>FRONT OF BUS</span>
      </div>
      <div className={styles.interior}>{children}</div>
    </div>
  );
}

export default Bus;
