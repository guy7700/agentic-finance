'use client';

import { useRef, useState, type FormEvent } from 'react';
import { Button } from '../ui/Button';
import { Honeypot, TextField } from '../forms/Fields';
import { FormError, FormSuccess } from '../forms/FormStatus';
import { useEnquiry } from '../forms/useEnquiry';

/**
 * "Receive the latest insights every month": email only (Tomer, 29 Nov 2026), sent to the team's
 * existing enquiries sheet as a newsletter request (there is no mailing-list tool connected yet).
 * The sheet's name column gets "Newsletter subscriber".
 */
export function NewsletterForm({ compact, label = 'Email' }: { compact?: boolean; label?: string }) {
  const [v, setV] = useState({ email: '' });
  const formRef = useRef<HTMLFormElement>(null);
  const { state, errors, submit, reset, touch, honeypot, setHoneypot } = useEnquiry('contact');

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await submit(
      { ...v, name: 'Newsletter subscriber', enquiryType: 'general', message: 'Newsletter: please add me to the monthly Agentic Finance newsletter.' },
      formRef.current,
    );
  };

  if (state.status === 'success') {
    return (
      <FormSuccess title="You’re on the list." onReset={() => (setV({ email: '' }), reset())} resetLabel="Add another email">
        <p>The next monthly issue comes to your inbox.</p>
      </FormSuccess>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className={compact ? 'grid gap-4' : 'grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end'}>
      <Honeypot value={honeypot} onChange={setHoneypot} />
      <TextField
        label={label}
        name="email"
        type="email"
        required
        autoComplete="email"
        value={v.email}
        onChange={(e) => (touch(), setV((c) => ({ ...c, email: e.target.value })))}
        error={errors.email}
      />
      <Button type="submit" size="lg" icon="arrow-right" disabled={state.status === 'submitting'} aria-busy={state.status === 'submitting'}>
        {state.status === 'submitting' ? 'Sending…' : 'Subscribe'}
      </Button>
      <div className={compact ? '' : 'sm:col-span-2'}>
        <FormError state={state} />
      </div>
    </form>
  );
}
