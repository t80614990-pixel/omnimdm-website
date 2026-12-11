"use client";

import { useState, type FormEvent } from "react";

type FormStatus = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");

    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        setStatus("error");
        return;
      }

      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-form-fields">
        <label className="contact-form-field">
          <span>Name</span>
          <input
            autoComplete="name"
            maxLength={100}
            name="name"
            required
          />
        </label>
        <label className="contact-form-field">
          <span>Email</span>
          <input
            autoComplete="email"
            maxLength={254}
            name="email"
            required
            type="email"
          />
        </label>
        <label className="contact-form-field contact-form-field-wide">
          <span>Subject</span>
          <input maxLength={140} name="subject" required />
        </label>
        <label className="contact-form-field contact-form-field-wide">
          <span>Message</span>
          <textarea maxLength={5000} name="message" required rows={6} />
        </label>
      </div>
      <div aria-hidden="true" className="contact-honeypot">
        <label>
          Website
          <input autoComplete="off" name="website" tabIndex={-1} />
        </label>
      </div>
      <div className="contact-form-actions">
        <button
          className="button button-primary contact-form-submit"
          disabled={status === "sending"}
          type="submit"
        >
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
        <p aria-live="polite" className={`contact-form-status contact-form-status-${status}`}>
          {status === "sent" &&
            "Your message has been sent. We’ll reply to the email address you provided."}
          {status === "error" && (
            <>
              We couldn’t send your message. Email us directly at{" "}
              <a href="mailto:contact@omnimdm.store">contact@omnimdm.store</a>.
            </>
          )}
        </p>
      </div>
    </form>
  );
}
