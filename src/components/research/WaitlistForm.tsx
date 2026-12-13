'use client';

import { useRef, useState, type FormEvent } from 'react';
import { track } from '../analytics/GoogleTag';
import { Honeypot, TextField } from '../forms/Fields';
import { FormError } from '../forms/FormStatus';
import { useEnquiry } from '../forms/useEnquiry';
import { Button } from '../ui/Button';
import { Icon } from '../ui/Icon';
import { SmartLink } from '../ui/SmartLink';

/**
 * Index waitlist (Tal via the user, 13 Dec 2026): the Q4 report, the Industry Map and the AiFi 100 are held
 * until 1 January 2027, so each page collects name, email and role instead of serving a file. Like
 * NewsletterForm, it writes to the team's enquiries sheet (there is no mailing-list tool yet); the message
 * column says which release the person is waiting for and that they join the monthly newsletter. The team
 * sends the files from that sheet on release day.
 */
export function WaitlistForm({ item, release }: { item: string; release: string }) {
  const [v, setV] = useState({ name: '', email: '', role: '' });
  const [roleError, setRoleError] = useState<string | undefined>();
  const formRef = useRef<HTMLFormElement>(null);
  const { state, errors, submit, touch, honeypot, setHoneypot } = useEnquiry('contact');

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const missingRole = !v.role.trim();
    setRoleError(missingRole ? 'Please enter your role.' : undefined);
    if (missingRole) {
      formRef.current?.querySelector<HTMLInputElement>('input[name="role"]')?.focus();
      return;
    }
    const ok = await submit(
      {
        ...v,
        enquiryType: 'general',
        message: `Waitlist: ${item} (out ${release}). Newsletter: please add me to the monthly Agentic Finance newsletter.`,
      },
      formRef.current,
    );
    if (ok) track('waitlist_join', { item });
  };

  if (state.status === 'success') {
    return (
      <div role="status">
        <span className="flex size-12 items-center justify-center rounded-full bg-gold text-ink">
          <Icon name="check" size={22} />
        </span>
        <p className="mt-5 text-2xl font-semibold">You are on the waitlist.</p>
        <p className="mt-2 leading-relaxed text-muted">
          We email you {item} on {release}. You are also on the list for the monthly Agentic Finance newsletter.
        </p>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-4">
      <Honeypot value={honeypot} onChange={setHoneypot} />
      <TextField
        label="Name"
        name="name"
        required
        autoComplete="name"
        value={v.name}
        onChange={(e) => (touch(), setV((c) => ({ ...c, name: e.target.value })))}
        error={errors.name}
      />
      <TextField
        label="Work email"
        name="email"
        type="email"
        required
        autoComplete="email"
        value={v.email}
        onChange={(e) => (touch(), setV((c) => ({ ...c, email: e.target.value })))}
        error={errors.email}
      />
      <TextField
        label="Role"
        name="role"
        required
        autoComplete="organization-title"
        value={v.role}
        onChange={(e) => (touch(), setRoleError(undefined), setV((c) => ({ ...c, role: e.target.value })))}
        error={roleError ?? errors.role}
      />
      <p className="text-sm leading-relaxed text-muted">
        We add you to the monthly Agentic Finance newsletter. See our{' '}
        <SmartLink href="/privacy" className="text-gold underline-offset-4 hover:underline">
          privacy policy
        </SmartLink>
        .
      </p>
      <Button type="submit" size="lg" icon="arrow-right" disabled={state.status === 'submitting'} aria-busy={state.status === 'submitting'}>
        {state.status === 'submitting' ? 'Sending…' : 'Join the waitlist'}
      </Button>
      <FormError state={state} />
    </form>
  );
}
