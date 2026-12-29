"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./Artwork";

export function CopyEmail({ email }: { email: string }) {
  const [ready, setReady] = useState(false);
  const [message, setMessage] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    setReady(Boolean(navigator.clipboard && window.isSecureContext));
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);
  return (
    <>
      {ready && (
        <button
          className="copy-email text-button"
          type="button"
          onClick={async () => {
            if (timer.current) clearTimeout(timer.current);
            try {
              await navigator.clipboard.writeText(email);
              setMessage("Email address copied.");
            } catch {
              setMessage(
                "Copy unavailable. Use the email link above to send a message.",
              );
            }
            timer.current = setTimeout(() => setMessage(""), 7000);
          }}
        >
          <Icon name="copy" size={16} /> Copy email address
        </button>
      )}
      <span className="copy-status" role="status" aria-live="polite">
        {message}
      </span>
    </>
  );
}

export function PrintResume() {
  return (
    <button
      className="button primary print-button"
      type="button"
      onClick={() => window.print()}
    >
      <Icon name="print" size={17} />
      Print / save as PDF
    </button>
  );
}

export function AdvertisingPreferences() {
  return (
    <button
      type="button"
      className="text-button"
      onClick={() => {
        try {
          localStorage.removeItem("cookie-consent");
          window.location.reload();
        } catch {
          window.alert(
            "Your browser is blocking saved preferences. Enable site storage to update your advertising choice.",
          );
        }
      }}
    >
      Advertising preferences
    </button>
  );
}
