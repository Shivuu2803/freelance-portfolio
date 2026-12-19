"use client";

import { useState } from "react";
import { useMarket } from "@/lib/market";
import { site } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const { budgets } = useMarket();
  // Web3Forms keys are public by design (free plan only accepts browser submissions).
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "3d75a066-8318-4916-a921-214ede922dc6";

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Without a Web3Forms key, hand the enquiry to the visitor's mail app instead.
    if (!accessKey) {
      const body = [...data.entries()].map(([k, v]) => `${k}: ${v}`).join("\n");
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
        "Project enquiry",
      )}&body=${encodeURIComponent(body)}`;
      return;
    }

    setStatus("sending");
    data.append("access_key", accessKey);
    data.append("subject", `New project enquiry from ${data.get("name")} · ${data.get("budget")}`);
    data.append("from_name", "Freelance site");
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const json = await res.json();
      if (!json.success) throw new Error(json.message);
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="card p-8 text-center">
        <p className="font-display text-2xl font-semibold">Thanks — got it.</p>
        <p className="mt-2 text-muted">I'll reply within one working day with next steps.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card space-y-4 p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-1.5 text-sm font-medium">
          Name
          <input name="name" required autoComplete="name" className="input" placeholder="Your name" />
        </label>
        <label className="space-y-1.5 text-sm font-medium">
          Email
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className="input"
            placeholder="Your email"
          />
        </label>
      </div>
      <label className="block space-y-1.5 text-sm font-medium">
        Budget
        <select name="budget" required defaultValue="" className="input">
          <option value="" disabled>
            Select a range
          </option>
          {budgets.map((b) => (
            <option key={b}>{b}</option>
          ))}
          <option>Not sure yet</option>
        </select>
      </label>
      <label className="block space-y-1.5 text-sm font-medium">
        Tell me about the project
        <textarea
          name="message"
          required
          rows={5}
          className="input resize-y"
          placeholder="What are you building, who is it for, and when do you need it?"
        />
      </label>
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted">I reply within one working day. No spam, ever.</p>
        <button type="submit" disabled={status === "sending"} className="btn-primary disabled:opacity-60">
          {status === "sending" ? "Sending…" : "Send enquiry"}
        </button>
      </div>
      {status === "error" && (
        <p className="text-sm text-danger" role="alert">
          Something went wrong. Please email me at{" "}
          <a className="underline" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          .
        </p>
      )}
    </form>
  );
}
