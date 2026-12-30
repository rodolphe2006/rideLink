"use client";

import styles from "./invite.module.css";
import { useRef, useState } from "react";
import BookingNotification from "../notification/BookingNotification";
import ConfirmInviteModal from "./ConfirmationPopUp";
import { sendInvitationAction } from "@/actions/invitation.action";
import { promoteUserAction } from "@/actions/promoteUser.action";
function Invite() {
  const emailRef = useRef<HTMLInputElement>(null);
  const confirmEmailRef = useRef<HTMLInputElement>(null);

  const [msg, setMsg] = useState<string>("");
  const [open, setOpen] = useState(false);
  const [checked, setChecked] = useState(false);
  const [emailChecked, setEmailChecked] = useState("");

  const [needsPromotion, setNeedsPromotion] = useState(false);
  const [notif, setNotif] = useState<"pending" | "success" | "error">(
    "pending",
  );

  function handleOpen() {
    const timeoutId = window.setTimeout(() => {
      setOpen(false);
      setMsg("");
    }, 8000);
    return () => window.clearTimeout(timeoutId);
  }

  const handleContinue = () => {
    const email = emailRef.current?.value;
    const confirmEmail = confirmEmailRef.current?.value;

    if (!email || !confirmEmail) {
      setMsg("Please enter an email address to continue with the invitation");
      setNotif("error");
      setOpen(true);
      handleOpen();
      return;
    }

    if (email !== confirmEmail) {
      setMsg(
        "Please make sure both email addresses are identical before continuing.",
      );
      setNotif("error");
      handleOpen();
      setOpen(true);
      return;
    }

    // open confirmation popup here
    setEmailChecked(email);
    setChecked(true);
  };

  async function handleSendInvitation() {
    const result = await sendInvitationAction(emailChecked);

    if (!result.success) {
      setMsg(result.message ?? "Something went wrong");
      setNotif("error");
      setOpen(true);
      handleOpen();
      return;
    }

    if (result.requireConfirmation) {
      setNeedsPromotion(true);
      setEmailChecked(result.email);
      setMsg("waiting for confirmation");
      setNotif("pending");
      setOpen(true);
      handleOpen();
      return;
    }
    setMsg(result.message ?? "Something went wrong");
    setNotif("success");
    setOpen(true);
    handleOpen();
    return;
  }

  async function handlePromotion() {
    const data = await promoteUserAction(emailChecked);
    if (!data.success) {
      setMsg(data.message ?? "Something went wrong");
      setNotif("error");
      setOpen(true);
      handleOpen();
      return;
    }
    setMsg(data.message ?? "Something went wrong");
    setNotif("success");
    setOpen(true);
    handleOpen();
  }

  return (
    <main className={styles.invitePage}>
      <section className={styles.inviteCard}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>TEAM · INVITATION</p>

          <h1>Invite employee</h1>

          <p>Send an invitation link to a new RideLink team member.</p>
        </div>

        <form className={styles.form}>
          <label>
            Work email
            <input
              type="email"
              placeholder="employee@ridlink.com"
              required
              ref={emailRef}
            />
          </label>

          <label>
            Confirm email
            <input
              type="email"
              placeholder="Confirm email"
              required
              ref={confirmEmailRef}
            />
          </label>

          <button
            type="button"
            className={styles.continueButton}
            onClick={() => handleContinue()}
            disabled={open}
          >
            Continue
          </button>
        </form>
      </section>
      {open && (
        <BookingNotification
          type={notif}
          title="Email verification failed"
          message={msg}
        />
      )}

      {checked && (
        <ConfirmInviteModal
          email={emailChecked}
          onConfirm={() => {
            if (needsPromotion) {
              handlePromotion();
            } else {
              handleSendInvitation();
            }
          }}
          onCancel={() => {
            setChecked((prev) => !prev);
            setNeedsPromotion(false);
          }}
        />
      )}
    </main>
  );
}

export default Invite;
