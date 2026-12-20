"use client";

import { useActionState } from "react";
import { submitEnquiry, type ContactState } from "@/app/contact/actions";
import { Icon } from "@/components/Icon";

const initialState: ContactState = { status: "idle", message: "" };

export default function ContactForm({
  serviceOptions,
  budgetOptions,
  submitLabel,
  successMessage,
  defaultService = "",
}: {
  serviceOptions: string[];
  budgetOptions: string[];
  submitLabel: string;
  successMessage: string;
  defaultService?: string;
}) {
  const [state, formAction, isPending] = useActionState(submitEnquiry, initialState);

  if (state.status === "success") {
    return (
      <div className="form-success" role="status">
        <span className="form-success-icon">
          <Icon name="check" size={30} />
        </span>
        <h3>Enquiry sent</h3>
        <p>{successMessage}</p>
      </div>
    );
  }

  const errors = state.fieldErrors ?? {};

  return (
    <form action={formAction} className="contact-form" noValidate>
      <div className="form-row">
        <label className={errors.name ? "has-error" : ""}>
          <span>Full name *</span>
          <input autoComplete="name" maxLength={120} name="name" placeholder="Your name" required />
          {errors.name ? <small className="field-error">{errors.name}</small> : null}
        </label>
        <label className={errors.email ? "has-error" : ""}>
          <span>Work email *</span>
          <input autoComplete="email" maxLength={200} name="email" placeholder="you@company.com" required type="email" />
          {errors.email ? <small className="field-error">{errors.email}</small> : null}
        </label>
      </div>
      <div className="form-row">
        <label>
          <span>Phone / WhatsApp</span>
          <input autoComplete="tel" maxLength={40} name="phone" placeholder="+1 555 000 0000" type="tel" />
        </label>
        <label>
          <span>Company</span>
          <input autoComplete="organization" maxLength={160} name="company" placeholder="Company name" />
        </label>
      </div>
      <div className="form-row">
        <label>
          <span>What do you need?</span>
          <select defaultValue={defaultService} name="service">
            <option value="">Select a service</option>
            {serviceOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
        <label>
          <span>Estimated budget</span>
          <select defaultValue="" name="budget">
            <option value="">Select a range</option>
            {budgetOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
      </div>
      <label className={errors.message ? "has-error" : ""}>
        <span>Tell us about your project *</span>
        <textarea
          maxLength={5000}
          name="message"
          placeholder="What are you building, who is it for, and when do you need it?"
          required
          rows={5}
        />
        {errors.message ? <small className="field-error">{errors.message}</small> : null}
      </label>
      <label aria-hidden="true" className="honeypot">
        Website
        <input autoComplete="off" name="website" tabIndex={-1} />
      </label>
      {state.status === "error" && state.message ? (
        <p className="form-alert" role="alert">
          {state.message}
        </p>
      ) : null}
      <button className="button button-primary button-lg" disabled={isPending} type="submit">
        {isPending ? "Sending…" : submitLabel} <Icon name="arrow" size={18} />
      </button>
      <p className="form-privacy">
        <Icon name="lock" size={15} /> Your details are kept confidential. We're happy to sign an NDA.
      </p>
    </form>
  );
}
