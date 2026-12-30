"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import styles from "./authForm.module.css";
import { registerUserSchema } from "@/schema/signUpSchema";
import { loginSchema } from "@/schema/loginSchema";
import { createUserAction } from "@/actions/cretateUser.action";
import BookingNotification, {
  type BookingNotificationType,
} from "@/components/notification/BookingNotification";
import { loginAction } from "@/actions/login.action";

type AuthMode = "login" | "signup" | "forgot-password";

type AuthNotification = {
  type: BookingNotificationType;
  title: string;
  message: string;
};

type Props = {
  mode: AuthMode;
};

const content: Record<
  AuthMode,
  { eyebrow: string; title: string; description: string; button: string }
> = {
  login: {
    eyebrow: "WELCOME BACK",
    title: "Sign in to RideLink",
    description: "Access your bookings and get ready for your next journey.",
    button: "Sign in",
  },
  signup: {
    eyebrow: "JOIN RIDELINK",
    title: "Create your account",
    description: "Save your details and make booking your next trip easier.",
    button: "Create account",
  },
  "forgot-password": {
    eyebrow: "ACCOUNT SUPPORT",
    title: "Forgot your password?",
    description:
      "Enter your email and we’ll help you get back into your account.",
    button: "Send reset link",
  },
};

function AuthForm({ mode }: Props) {
  const router = useRouter();
  const [notification, setNotification] = useState<AuthNotification | null>(
    null,
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const pageContent = content[mode];

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    if (mode === "signup") {
      if (formData.get("password") !== formData.get("confirmPassword")) {
        setNotification({
          type: "error",
          title: "Passwords do not match",
          message: "Please make sure both password fields are the same.",
        });
        return;
      }

      const validation = registerUserSchema.safeParse({
        firstName: formData.get("firstName"),
        secondName: formData.get("secondName"),
        mail: formData.get("mail")?.toString().trim().toLowerCase(),
        phoneNumber: formData.get("phoneNumber"),
        password: formData.get("password"),
      });

      if (!validation.success) {
        setNotification({
          type: "error",
          title: "Check your details",
          message: validation.error.issues[0]?.message ?? "Check your details.",
        });
        return;
      }

      setIsSubmitting(true);
      setNotification({
        type: "pending",
        title: "Creating your account",
        message: "Please wait while we set up your RideLink account.",
      });

      try {
        const result = await createUserAction(validation.data);
        if (!result.success) {
          setNotification({
            type: "error",
            title: "Account could not be created",
            message:
              ("message" in result && result.message) ||
              "Something went wrong. Please try again.",
          });
          return;
        }

        form.reset();
        router.replace("/booking?signup=success");
      } catch {
        setNotification({
          type: "error",
          title: "Account could not be created",
          message: "Something went wrong. Please try again.",
        });
      } finally {
        setIsSubmitting(false);
      }
      return;
    }
    if (mode === "login") {
      const validation = loginSchema.safeParse({
        mail: formData.get("mail")?.toString().trim().toLowerCase(),
        password: formData.get("password"),
      });
      if (!validation.success) {
        setNotification({
          type: "error",
          title: "Check your details",
          message: validation.error.issues[0]?.message ?? "Check your details.",
        });
        return;
      }

      setIsSubmitting(true);
      setNotification({
        type: "pending",
        title: "Signing in",
        message: "Please wait while we sign you in.",
      });

      try {
        const result = await loginAction(validation.data);
        if (!result.success) {
          setNotification({
            type: "error",
            title: "Sign in failed",
            message: result.message,
          });
          return;
        }

        form.reset();
        if (result.userRole === "ADMIN") {
          router.replace("/Dashboard?login=success");
          return;
        }
        router.replace("/booking?login=success");
      } catch {
        setNotification({
          type: "error",
          title: "Sign in failed",
          message: "Something went wrong. Please try again.",
        });
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    setNotification({
      type: "error",
      title: "Not available yet",
      message:
        mode === "forgot-password"
          ? "Password reset is not connected yet."
          : "Account access is not connected yet.",
    });
  }

  return (
    <main className={styles.page}>
      <section className={styles.card} aria-labelledby="auth-title">
        <Link className={styles.brand} href="/" aria-label="RideLink home">
          <span className={styles.brandMark} aria-hidden="true">
            R
          </span>
          <span>
            Ride<span className={styles.brandAccent}>Link</span>
          </span>
        </Link>

        <p className={styles.eyebrow}>{pageContent.eyebrow}</p>
        <h1 id="auth-title">{pageContent.title}</h1>
        <p className={styles.description}>{pageContent.description}</p>

        <form className={styles.form} onSubmit={handleSubmit}>
          {mode === "signup" && (
            <label>
              First name
              <input
                type="text"
                name="firstName"
                autoComplete="given-name"
                placeholder="First name"
                required
              />
            </label>
          )}

          {mode === "signup" && (
            <label>
              Second name
              <input
                type="text"
                name="secondName"
                autoComplete="family-name"
                placeholder="Second name"
                required
              />
            </label>
          )}

          {mode === "signup" && (
            <label>
              Phone number
              <input
                type="tel"
                name="phoneNumber"
                autoComplete="tel"
                inputMode="tel"
                placeholder="e.g. +256 700 000 000"
                maxLength={24}
                required
              />
            </label>
          )}

          <label>
            Email address
            <input
              type="email"
              name="mail"
              autoComplete="email"
              placeholder="you@example.com"
              required
            />
          </label>

          {mode !== "forgot-password" && (
            <label>
              Password
              <input
                type="password"
                name="password"
                autoComplete={
                  mode === "signup" ? "new-password" : "current-password"
                }
                minLength={8}
                placeholder="At least 8 characters"
                required
              />
            </label>
          )}

          {mode === "signup" && (
            <label>
              Confirm password
              <input
                type="password"
                name="confirmPassword"
                autoComplete="new-password"
                minLength={8}
                placeholder="Re-enter your password"
                required
              />
            </label>
          )}

          {mode === "login" && (
            <div className={styles.forgotLink}>
              <Link href="/forgot-password">Forgot password?</Link>
            </div>
          )}

          <button
            className={styles.submitButton}
            type="submit"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
          >
            {isSubmitting
              ? mode === "signup"
                ? "Creating account..."
                : "Signing in..."
              : pageContent.button}
            <span aria-hidden="true">→</span>
          </button>
        </form>

        {notification && (
          <BookingNotification
            key={`${notification.type}-${notification.title}-${notification.message}`}
            type={notification.type}
            title={notification.title}
            message={notification.message}
          />
        )}

        {mode === "login" ? (
          <p className={styles.switchPrompt}>
            New to RideLink? <Link href="/signup">Create an account</Link>
          </p>
        ) : mode === "signup" ? (
          <p className={styles.switchPrompt}>
            Already have an account? <Link href="/login">Sign in</Link>
          </p>
        ) : (
          <p className={styles.switchPrompt}>
            Remembered your password? <Link href="/login">Back to sign in</Link>
          </p>
        )}
      </section>
    </main>
  );
}

export default AuthForm;
