"use client";

import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { PERSONAL } from "@/lib/constants";

const ENDPOINT = "https://api.web3forms.com/submit";
const TIMEOUT_MS = 15000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Field = "name" | "email" | "message";
type Values = Record<Field, string>;
type Errors = Partial<Record<Field, string>>;
type Status = "idle" | "sending" | "sent" | "failed";

const EMPTY: Values = { name: "", email: "", message: "" };
const ORDER: Field[] = ["name", "email", "message"];

function validate(values: Values): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = "Please add your name.";
  if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = "Please enter a valid email address.";
  if (values.message.trim().length < 10) errors.message = "Please write at least 10 characters.";
  return errors;
}

const mono = { fontFamily: "var(--font-mono)" };

export default function ContactForm() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLParagraphElement>(null);
  const sendRef = useRef<HTMLButtonElement>(null);
  const sending = useRef(false); // blocks a second submit before the button re-renders
  const restart = useRef(false);

  useEffect(() => {
    if (status === "sent") doneRef.current?.focus();
    // disabling the button drops keyboard focus, so hand it back after a failure
    if (status === "failed" && document.activeElement === document.body) {
      sendRef.current?.focus({ preventScroll: true });
    }
    if (status === "idle" && restart.current) {
      restart.current = false;
      formRef.current?.querySelector<HTMLInputElement>("#contact-name")?.focus();
    }
  }, [status]);

  const change = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const field = e.target.name as Field;
    const next = { ...values, [field]: e.target.value };
    setValues(next);
    // once a field has complained, update the complaint as the person types
    if (errors[field]) setErrors({ ...errors, [field]: validate(next)[field] });
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending.current) return;

    const found = validate(values);
    setErrors(found);
    const firstBad = ORDER.find((field) => found[field]);
    if (firstBad) {
      e.currentTarget.querySelector<HTMLElement>(`#contact-${firstBad}`)?.focus();
      return;
    }

    const key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    if (!key) {
      if (process.env.NODE_ENV !== "production") {
        console.warn(
          "Contact form: NEXT_PUBLIC_WEB3FORMS_KEY is missing. Add it to .env.local and restart the dev server."
        );
      }
      setStatus("failed");
      return;
    }

    const body = new FormData(e.currentTarget); // includes the honeypot only if a bot ticked it
    body.set("name", values.name.trim());
    body.set("email", values.email.trim());
    body.set("message", values.message.trim());
    body.set("access_key", key);
    body.set("subject", "New message from my portfolio");
    body.set("from_name", "Portfolio contact form");

    sending.current = true;
    setStatus("sending");
    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body,
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      const result: { success?: boolean } = await response.json();
      if (!response.ok || !result.success) throw new Error("Web3Forms rejected the message");
      setValues(EMPTY);
      setStatus("sent");
    } catch {
      setStatus("failed");
    } finally {
      sending.current = false;
    }
  };

  const field = (name: Field, label: string, extra: { type?: string; autoComplete: string }) => {
    const error = errors[name];
    const props = {
      id: `contact-${name}`,
      name,
      value: values[name],
      onChange: change,
      required: true,
      autoComplete: extra.autoComplete,
      "aria-invalid": error ? true : undefined,
      "aria-describedby": error ? `contact-${name}-error` : undefined,
      className: "contact-field px-4 py-3 text-base",
      style: { fontFamily: "var(--font-body)" },
    };
    return (
      <div className="flex flex-col gap-2">
        <label htmlFor={props.id} className="text-xs" style={{ ...mono, color: "var(--band-muted)" }}>
          {label}
        </label>
        {name === "message" ? (
          <textarea {...props} rows={5} className={`${props.className} resize-y`} />
        ) : (
          <input {...props} type={extra.type ?? "text"} />
        )}
        {error && (
          <p id={`contact-${name}-error`} className="text-sm" style={{ color: "var(--band-accent)" }}>
            {error}
          </p>
        )}
      </div>
    );
  };

  const invalidCount = ORDER.filter((name) => errors[name]).length;

  return (
    <div>
      {/* one steady live region, so announcements are not lost when the form swaps out */}
      <p aria-live="polite" role="status" className="sr-only">
        {status === "sending" && "Sending your message."}
        {status === "sent" && "Thanks, I got your message."}
        {status === "failed" && "Your message was not sent."}
        {status === "idle" && invalidCount > 0 && "Please check the highlighted fields."}
      </p>

      {status === "sent" ? (
        <div
          className="flex flex-col items-start gap-4 rounded-2xl p-8"
          style={{ border: "1px solid var(--band-line)", backgroundColor: "var(--band-pill)" }}
        >
          <span aria-hidden="true" className="h-3.5 w-3.5 rounded-full" style={{ backgroundColor: "var(--band-accent)" }} />
          <p
            ref={doneRef}
            tabIndex={-1}
            className="text-2xl outline-none sm:text-3xl"
            style={{ fontFamily: "var(--font-display)", fontWeight: 700, lineHeight: 1.3 }}
          >
            Thanks, I got your message.
          </p>
          <button
            type="button"
            onClick={() => {
              restart.current = true;
              setStatus("idle");
            }}
            className="contact-link contact-quiet cursor-pointer text-sm underline underline-offset-4"
            style={mono}
          >
            Send another
          </button>
        </div>
      ) : (
        <form ref={formRef} onSubmit={submit} noValidate className="flex flex-col gap-5">
          {field("name", "Your name", { autoComplete: "name" })}
          {field("email", "Your email", { type: "email", autoComplete: "email" })}
          {field("message", "Your message", { autoComplete: "off" })}

          {/* honeypot: hidden from people, tempting to bots */}
          <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

          {status === "failed" && (
            <p
              role="alert"
              className="rounded-lg px-4 py-3 text-sm leading-6"
              style={{ border: "1px solid var(--band-accent)" }}
            >
              Sorry, your message did not go through. What you typed is still here. You can try again, or email me
              at{" "}
              <a
                href={`mailto:${PERSONAL.email}`}
                className="contact-link underline underline-offset-4"
                style={{ color: "var(--band-accent)", overflowWrap: "anywhere" }}
              >
                {PERSONAL.email}
              </a>
              .
            </p>
          )}

          <button
            ref={sendRef}
            type="submit"
            disabled={status === "sending"}
            className="contact-send contact-link self-stretch rounded-md px-8 py-3.5 text-sm sm:self-start"
            style={{ fontFamily: "var(--font-body)", fontWeight: 500 }}
          >
            {status === "sending" ? "Sending..." : "Send message"}
          </button>
        </form>
      )}
    </div>
  );
}
