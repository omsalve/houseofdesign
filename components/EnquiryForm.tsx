"use client";

import { useActionState } from "react";
import { prepareBrief, type BriefState } from "@/app/contact/brief";
import { site } from "@/content/site";
import { ArrowRight, WhatsApp } from "./Icons";

export function EnquiryForm() {
  const [state, action, pending] = useActionState<BriefState, FormData>(prepareBrief, {}, "/contact");
  const values = state.values;
  return (
    <div>
      <form action={action} className="brief-form">
        <label>
          Your name
          <input name="name" autoComplete="name" defaultValue={values?.name} maxLength={120} required />
        </label>
        <label>
          Project city
          <input name="city" autoComplete="address-level2" defaultValue={values?.city} maxLength={120} required />
        </label>
        <label>
          Type of space
          <select name="type" defaultValue={values?.type ?? ""} required>
            <option value="" disabled>
              Select a space
            </option>
            <option>Residence</option>
            <option>Workplace</option>
            <option>Other</option>
          </select>
        </label>
        <label>
          Email (optional)
          <input name="email" type="email" autoComplete="email" defaultValue={values?.email} maxLength={120} />
        </label>
        <label>
          Area (optional)
          <input name="area" placeholder="Approx. sq ft" defaultValue={values?.area} maxLength={120} />
        </label>
        <label>
          Budget (optional)
          <input name="budget" placeholder="Your working range" defaultValue={values?.budget} maxLength={120} />
        </label>
        <label className="sm:col-span-2">
          Timeline (optional)
          <input name="timeline" placeholder="When would you like to move in?" defaultValue={values?.timeline} maxLength={120} />
        </label>
        <label className="sm:col-span-2">
          A little about your space (optional)
          <textarea name="message" defaultValue={values?.message} maxLength={700} rows={3} />
        </label>
        <div className="sm:col-span-2">
          {state.error && (
            <p role="alert" className="mb-4 text-accent">
              {state.error}
            </p>
          )}
          <button type="submit" disabled={pending} className="btn btn-accent">
            {pending ? "Preparing…" : state.message ? "Update enquiry" : "Prepare enquiry"} <ArrowRight />
          </button>
          <p className="mt-3 text-sm text-fg-2">Review your note, then send it by WhatsApp or email.</p>
        </div>
      </form>
      <div aria-live="polite">
        {state.message && (
          <section className="mt-8 border border-line p-6">
            <h3 className="font-serif text-2xl">Your project enquiry</h3>
            <p className="my-5 whitespace-pre-line break-words leading-relaxed text-fg-2">{state.message}</p>
            <div className="flex flex-wrap gap-3">
              <a href={`${site.whatsapp}?text=${encodeURIComponent(state.message)}`} className="btn btn-solid">
                <WhatsApp /> Open WhatsApp
              </a>
              <a href={`mailto:${site.email}?subject=Project%20enquiry&body=${encodeURIComponent(state.message)}`} className="btn btn-line">
                Open email
              </a>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
