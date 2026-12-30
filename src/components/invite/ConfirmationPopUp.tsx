"use client";

import styles from "./invite.module.css";

type Props = {
  email: string;
  confirmationrequired?: boolean;
  onCancel: () => void;
  onConfirm: () => void;
};

export default function ConfirmInviteModal({
  email,
  onCancel,
  onConfirm,
  confirmationrequired,
}: Props) {
  return (
    <div className={styles.overlay}>
      <section className={styles.modal}>
        <div className={styles.modalIcon}>✉</div>

        <div className={styles.modalContent}>
          <h3>
            {confirmationrequired
              ? "Are you sure you want to promote this user?"
              : "Are you sure you want to send this invitation?"}
          </h3>

          <p>
            {confirmationrequired
              ? "This user will be promoted to employee."
              : "A registration link will be sent to:"}
          </p>

          <strong className={styles.email}>{email}</strong>
        </div>

        <div className={styles.modalActions}>
          <button className={styles.cancelButton} onClick={onCancel}>
            Cancel
          </button>

          <button className={styles.confirmButton} onClick={onConfirm}>
            Send invite
          </button>
        </div>
      </section>
    </div>
  );
}
