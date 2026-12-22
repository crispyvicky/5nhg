'use client';

import { useId, useState, type FormEvent } from 'react';
import { company } from '@/brand/tokens';
import { contact } from '@/content/pages';

type Errors = Partial<Record<'name' | 'email' | 'message', string>>;

/**
 * Unstyled, accessible enquiry form. Opens the visitor's email client with a
 * pre-filled message. Versions style it through descendant selectors:
 * `[data-field]`, `label`, `input`, `select`, `textarea`, `[data-error]`, `button`.
 */
export default function EnquiryForm({
  className,
  submitLabel = 'Send enquiry',
  defaultInterest = contact.interests[0],
  defaultMessage,
}: {
  className?: string;
  submitLabel?: string;
  defaultInterest?: string;
  defaultMessage?: string;
}) {
  const uid = useId().replace(/:/g, '');
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState('');

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const next: Errors = {};
    if (!String(data.get('name') || '').trim()) next.name = 'Please enter your name.';
    const email = String(data.get('email') || '').trim();
    if (!email) next.email = 'Please enter your work email.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Please enter a valid email address.';
    if (!String(data.get('message') || '').trim()) next.message = 'Tell us briefly what you need.';
    setErrors(next);

    const firstError = Object.keys(next)[0];
    if (firstError) {
      (form.elements.namedItem(firstError) as HTMLElement | null)?.focus();
      setStatus('');
      return;
    }

    const subject = encodeURIComponent(`NHG Pharma enquiry — ${data.get('interest') || 'General'}`);
    const body = encodeURIComponent(
      `Name: ${data.get('name')}\nCompany: ${data.get('company')}\nEmail: ${email}\nInterest: ${data.get('interest')}\n\nMessage:\n${data.get('message')}`
    );
    window.location.href = `mailto:${company.email}?subject=${subject}&body=${body}`;
    setStatus('Thank you — your email app is opening with your enquiry ready to send.');
  };

  const field = (name: keyof Errors | 'company', label: string, input: React.ReactNode, hint?: string) => {
    const err = name in errors ? errors[name as keyof Errors] : undefined;
    return (
      <div data-field data-invalid={err ? 'true' : undefined}>
        <label htmlFor={`${uid}-${name}`}>{label}</label>
        {input}
        {hint ? <span data-hint id={`${uid}-${name}-hint`}>{hint}</span> : null}
        {err ? (
          <span data-error id={`${uid}-${name}-err`} role="alert">
            {err}
          </span>
        ) : null}
      </div>
    );
  };

  const describe = (name: keyof Errors) => (errors[name] ? `${uid}-${name}-err` : undefined);

  return (
    <form className={className} onSubmit={onSubmit} noValidate aria-describedby={`${uid}-status`}>
      {field(
        'name',
        'Full name',
        <input id={`${uid}-name`} name="name" autoComplete="name" required aria-invalid={!!errors.name} aria-describedby={describe('name')} />
      )}
      {field('company', 'Company', <input id={`${uid}-company`} name="company" autoComplete="organization" />)}
      {field(
        'email',
        'Work email',
        <input
          id={`${uid}-email`}
          name="email"
          type="email"
          autoComplete="email"
          required
          aria-invalid={!!errors.email}
          aria-describedby={describe('email')}
        />
      )}
      <div data-field>
        <label htmlFor={`${uid}-interest`}>I am looking for</label>
        <select id={`${uid}-interest`} name="interest" defaultValue={defaultInterest}>
          {contact.interests.map((i) => (
            <option key={i}>{i}</option>
          ))}
        </select>
      </div>
      {field(
        'message',
        'Message',
        <textarea
          id={`${uid}-message`}
          name="message"
          rows={5}
          defaultValue={defaultMessage}
          required
          aria-invalid={!!errors.message}
          aria-describedby={[describe('message'), `${uid}-message-hint`].filter(Boolean).join(' ')}
        />,
        'Product names, volumes, target markets, or documentation needs.'
      )}
      <button type="submit" data-submit>
        <span>{submitLabel}</span>
      </button>
      <p id={`${uid}-status`} data-status aria-live="polite">
        {status}
      </p>
    </form>
  );
}
