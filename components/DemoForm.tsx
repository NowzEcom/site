"use client";

import { useState } from "react";
import { CalendarDays, CheckCircle2 } from "lucide-react";
import { demo } from "@/data/content";

const fieldClass =
  "w-full rounded-tile border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/35 backdrop-blur transition-colors focus:border-accent-blue/60 focus:outline-none";

export default function DemoForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="glass flex flex-col items-center gap-4 p-10 text-center">
        <CheckCircle2 size={40} className="text-emerald-400" />
        <p className="text-base leading-relaxed text-white/90">
          {demo.form.success}
        </p>
      </div>
    );
  }

  return (
    <form
      className="glass flex flex-col gap-4 p-7 sm:p-8"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <input
        type="text"
        name="name"
        required
        placeholder={demo.form.name}
        className={fieldClass}
      />
      <input
        type="email"
        name="email"
        required
        placeholder={demo.form.email}
        className={fieldClass}
      />
      <input
        type="tel"
        name="whatsapp"
        required
        placeholder={demo.form.whatsapp}
        className={fieldClass}
      />
      <select
        name="revenue"
        required
        defaultValue=""
        className={`${fieldClass} appearance-none [&>option]:bg-bg-alt`}
      >
        <option value="" disabled>
          {demo.form.revenue}
        </option>
        {demo.form.revenueOptions.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <textarea
        name="message"
        rows={4}
        placeholder={demo.form.message}
        className={`${fieldClass} resize-none`}
      />
      <button type="submit" className="btn btn-md btn-primary mt-2 w-full">
        <CalendarDays size={16} />
        {demo.form.submit}
      </button>
    </form>
  );
}
