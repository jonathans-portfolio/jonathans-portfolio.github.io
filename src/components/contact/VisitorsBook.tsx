"use client";

import { useRef, useState } from "react";
import { Burst, Typewriter } from "@/components/motion/effects";
import { site } from "@/content/site";

const TOPICS = ["Campaign", "Identity", "Motion", "Poster", "Something else"];
type Errors = Partial<Record<"name" | "email" | "topic" | "message" | "form", string>>;

export function VisitorsBook() {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [entry, setEntry] = useState<{ n: number; name: string; message: string; topic: string } | null>(null);
  const [topic, setTopic] = useState("");
  const form = useRef<HTMLFormElement>(null);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd.entries()) as Record<string, string>;
    const local: Errors = {};
    if (!data.name?.trim()) local.name = "Tell me your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email ?? "")) local.email = "That email address doesn't look right.";
    if (!data.topic) local.topic = "Choose what it's about.";
    if ((data.message ?? "").trim().length < 10) local.message = "Write at least a sentence (10 characters or more).";
    setErrors(local);
    if (Object.keys(local).length) {
      const first = Object.keys(local)[0];
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    // The site is static (GitHub Pages), so the message goes out through the visitor's own email app.
    const subject = `${data.topic}: message from ${data.name.trim()}`;
    const body = `${data.message.trim()}\n\n${data.name.trim()}\n${data.email.trim()}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setEntry({ n: 0, name: data.name, message: data.message, topic: data.topic });
    setState("done");
  };

  return (
    <div className="relative mx-auto max-w-[1180px] [perspective:2400px]">
      <div className="grid overflow-hidden rounded-[32px] shadow-[0_40px_80px_-40px_rgba(11,11,20,0.45)] ring-1 ring-black/5 md:grid-cols-2">
        {/* left page */}
        <section aria-label="What happens next" className="studio-night relative p-6 text-night-ink sm:p-10">
          <p className="text-[0.9rem] font-medium text-night-ink/60">Message for {site.designer}</p>
          {entry ? (
            <div className="mt-8">
              <p className="label text-ultra">{entry.topic}</p>
              <p className="mt-4 whitespace-pre-line text-[1.25rem] leading-relaxed">
                <Typewriter text={entry.message} cps={42} />
              </p>
              <p className="mt-6 text-right text-[1.05rem] font-semibold text-night-ink/80">— {entry.name}</p>
            </div>
          ) : (
            <div className="mt-6">
              <p className="headline text-[length:clamp(1.8rem,3vw,2.6rem)]">Tell me what you&rsquo;re building.</p>
              <ol className="mt-8 space-y-4 text-[1rem] text-night-ink/80">
                {["What you\u2019re making, and who it\u2019s for", "When it needs to exist", "Half-baked ideas welcome. Those are my favourite kind"].map((t, i) => (
                  <li key={t} className="flex gap-3">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ultra text-[0.8rem] font-semibold text-white">{i + 1}</span>
                    {t}
                  </li>
                ))}
              </ol>
            </div>
          )}
        </section>

        {/* right page: the form, which turns when you sign */}
        <section aria-label="Write an entry" className="relative bg-white p-6 sm:p-10">
          {state === "done" ? (
            <div role="status" className="relative flex h-full flex-col justify-center">
              <span className="relative block h-16 w-16">
                <Burst fire={1} className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2" />
              <svg viewBox="0 0 80 80" className="h-16 w-16" aria-hidden>
                  <circle cx="40" cy="40" r="36" fill="none" stroke="#15803d" strokeWidth="3" />
                  <path d="M24 41 L35 52 L57 29" stroke="#15803d" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <h2 className="headline mt-5 text-[2.2rem]">Almost there.</h2>
              <p className="mt-3 max-w-[40ch] text-graphite">
                Your email app should have opened with the message ready. Press send there. If nothing opened, email{" "}
                <a href={`mailto:${site.email}`} className="text-ultra underline underline-offset-4">{site.email}</a>.
              </p>
              <button
                type="button"
                onClick={() => {
                  setEntry(null);
                  setTopic("");
                  setState("idle");
                }}
                className="label mt-8 self-start border border-ink px-4 py-3 hover:bg-ink hover:text-plaster"
              >
                Send another
              </button>
            </div>
          ) : (
            <form ref={form} onSubmit={submit} noValidate className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <Field id="name" label="Your name" error={errors.name}>
                  <input id="name" name="name" autoComplete="name" required className={input} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined} />
                </Field>
                <Field id="email" label="Email for the reply" error={errors.email}>
                  <input id="email" name="email" type="email" autoComplete="email" required className={input} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-err" : undefined} />
                </Field>
              </div>
              <fieldset aria-describedby={errors.topic ? "topic-err" : undefined}>
                <legend className="label mb-2 text-graphite">It&rsquo;s about</legend>
                <div className="flex flex-wrap gap-2">
                  {TOPICS.map((t) => (
                    <label key={t} className={`label cursor-pointer border px-3 py-2 transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-ultra ${topic === t ? "border-ultra bg-ultra text-plaster" : "border-ink/40 hover:border-ink"}`}>
                      <input type="radio" name="topic" value={t} checked={topic === t} onChange={() => setTopic(t)} className="sr-only" />
                      {t}
                    </label>
                  ))}
                </div>
                {errors.topic ? <p id="topic-err" className="label mt-2 normal-case tracking-normal text-[#b3261e]">{errors.topic}</p> : null}
              </fieldset>
              <Field id="message" label="Your message" error={errors.message}>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  required
                  placeholder="We're launching something and it needs to slap."
                  className={`${input} resize-y text-[1.05rem] leading-relaxed`}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "message-err" : undefined}
                />
              </Field>
              {/* honeypot */}
              <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
                <label htmlFor="website">Website</label>
                <input id="website" name="website" tabIndex={-1} autoComplete="off" />
              </div>
              {errors.form ? <p role="alert" className="text-[#b3261e]">{errors.form}</p> : null}
              <button type="submit" disabled={state === "sending"} className="label w-full bg-ink px-5 py-4 text-plaster transition-colors hover:bg-ultra disabled:opacity-60 sm:w-auto">
                {state === "sending" ? "Sending…" : "Send message →"}
              </button>
            </form>
          )}
        </section>
      </div>
      {/* spine */}
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-10 -translate-x-1/2 bg-[linear-gradient(90deg,transparent,rgba(0,0,0,0.08),transparent)] md:block" />
    </div>
  );
}

const input = "w-full border-0 border-b border-ink/50 bg-transparent px-0 py-2 text-[1.05rem] outline-none transition-colors focus:border-ultra focus-visible:outline-none aria-[invalid=true]:border-[#b3261e]";

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="text-[0.85rem] font-medium text-graphite">{label}</label>
      {children}
      {error ? <p id={`${id}-err`} className="label mt-2 normal-case tracking-normal text-[#b3261e]">{error}</p> : null}
    </div>
  );
}
