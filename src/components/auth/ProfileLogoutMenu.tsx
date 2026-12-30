"use client";

import { useState, type FocusEvent, type MouseEvent } from "react";
import { logoutAction } from "@/actions/logout.action";
import styles from "@/app/Dashboard/page.module.css";

type Props = {
  firstName: string;
  secondName: string;
};

export default function ProfileLogoutMenu({
  firstName,
  secondName,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const fullName = `${firstName} ${secondName}`;
  const initials = `${firstName[0]?.toUpperCase() ?? ""} ${secondName[0]?.toUpperCase() ?? ""}`;

  function closeOnBlur(event: FocusEvent<HTMLDivElement>) {
    if (
      event.relatedTarget instanceof Node &&
      event.currentTarget.contains(event.relatedTarget)
    ) {
      return;
    }
    setIsOpen(false);
  }

  function closeOnMouseLeave(event: MouseEvent<HTMLDivElement>) {
    if (!event.currentTarget.contains(document.activeElement)) {
      setIsOpen(false);
    }
  }

  return (
    <div
      className={styles.profileMenu}
      data-open={isOpen}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={closeOnMouseLeave}
      onFocus={() => setIsOpen(true)}
      onBlur={closeOnBlur}
    >
      <button
        className={styles.adminAvatar}
        type="button"
        aria-label="Open account menu"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls="profile-logout-menu"
        onClick={() => setIsOpen((open) => !open)}
      >
        {initials}
      </button>
      <div
        className={styles.logoutPopover}
        id="profile-logout-menu"
        role="menu"
        aria-label="Account menu"
        aria-hidden={!isOpen}
      >
        <p className={styles.logoutEyebrow}>SIGNED IN AS</p>
        <strong className={styles.logoutName}>{fullName}</strong>
        <form action={logoutAction}>
          <button
            className={styles.logoutButton}
            type="submit"
            role="menuitem"
            tabIndex={isOpen ? 0 : -1}
          >
            <span aria-hidden="true">↪</span>
            Log out
          </button>
        </form>
      </div>
    </div>
  );
}
