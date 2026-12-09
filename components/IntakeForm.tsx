"use client";

import { useEffect, useState } from "react";
import { CAL_URL, INTAKE } from "@/lib/content";
import Button from "@/components/Button";

const field =
  "mt-1.5 w-full rounded-xl border border-line bg-card px-4 py-3 text-[1rem] text-ink placeholder:text-muted/70 focus:border-rust focus:outline-none focus:ring-2 focus:ring-rust/25";
const label = "block text-[0.95rem] font-semibold text-ink";

const EXPERIENCE = [
  "New to climbing",
  "Under 2 years",
  "2 to 5 years",
  "5+ years",
];

export default function IntakeForm() {
  const [service, setService] = useState("intro");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("service");
    if (wanted && INTAKE.services.some((s) => s.id === wanted)) setService(wanted);
  }, []);

  const showGroup = service === "host-clinic" || service === "corporate";
  const showExperience = !showGroup;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("_gotcha")) return; // honeypot
    data.set("_subject", `Prusik inquiry: ${INTAKE.services.find((s) => s.id === service)?.label}`);
    setStatus("sending");
    try {
      const res = await fetch(INTAKE.endpoint, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="mt-10 rounded-panel border border-line bg-card p-7 shadow-soft sm:p-9" role="status">
        <h2 className="font-display text-[1.8rem] leading-tight text-ink">Got it. Thank you.</h2>
        <p className="mt-3 max-w-[50ch] text-copy text-muted">
          Next step: pick a time for a free 15-minute call. I’ll have read your answers by then.
        </p>
        <div className="mt-6">
          <Button href={CAL_URL}>Pick a time</Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-10 grid gap-6" noValidate={false}>
      <div>
        <label htmlFor="service" className={label}>
          What are you interested in?
        </label>
        <select
          id="service"
          name="service"
          value={service}
          onChange={(e) => setService(e.target.value)}
          className={field}
        >
          {INTAKE.services.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>
            Your name
          </label>
          <input id="name" name="name" type="text" required autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor="email" className={label}>
            Email
          </label>
          <input id="email" name="email" type="email" required autoComplete="email" className={field} />
        </div>
      </div>

      <div>
        <label htmlFor="phone" className={label}>
          Phone <span className="font-normal text-muted">(optional)</span>
        </label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" className={field} />
      </div>

      {showGroup ? (
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="org" className={label}>
              {service === "host-clinic" ? "Gym name and city" : "Group or company"}
            </label>
            <input id="org" name="organization" type="text" required className={field} />
          </div>
          <div>
            <label htmlFor="size" className={label}>
              {service === "host-clinic" ? "Climbers you expect" : "Group size"}
            </label>
            <input id="size" name="group_size" type="text" inputMode="numeric" className={field} />
          </div>
        </div>
      ) : null}

      {showExperience ? (
        <div>
          <label htmlFor="experience" className={label}>
            How long have you been climbing?
          </label>
          <select id="experience" name="experience" defaultValue="" className={field}>
            <option value="" disabled>
              Choose one
            </option>
            {EXPERIENCE.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </div>
      ) : null}

      <div>
        <label htmlFor="goal" className={label}>
          {showGroup ? "What do you want out of it?" : "What do you want to work on?"}
        </label>
        <textarea
          id="goal"
          name="goal"
          rows={5}
          required
          placeholder={
            showGroup
              ? "Dates, goals, anything I should know."
              : "A fear, a project, a grade, something that keeps going wrong."
          }
          className={field}
        />
      </div>

      {/* Honeypot: real people never see or fill this. */}
      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex min-h-[48px] items-center gap-2 rounded-full bg-rust px-7 py-3 font-body text-[1rem] font-semibold text-[#FFF8EE] transition-colors duration-150 hover:bg-rust-dark disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Send and pick a time"}
        </button>
        {status === "error" ? (
          <p role="alert" className="text-small text-rust">
            That didn’t send. Please try again, or email prusikguide@gmail.com.
          </p>
        ) : null}
      </div>
    </form>
  );
}
