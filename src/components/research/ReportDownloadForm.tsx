'use client';

import { useRef, useState, type FormEvent } from 'react';
import { track } from '../analytics/GoogleTag';
import { Honeypot, TextField } from '../forms/Fields';
import { FormError } from '../forms/FormStatus';
import { useEnquiry } from '../forms/useEnquiry';
import { Button, ButtonLink } from '../ui/Button';
import { Icon } from '../ui/Icon';
import { SmartLink } from '../ui/SmartLink';

/**
 * Gated research download (user, 13 Dec 2026: the Q4 report and the industry map): name, email and role before the PDF, and each person
 * joins the monthly newsletter. Like NewsletterForm, it writes to the team's enquiries sheet (there is
 * no mailing-list tool yet); the message column says which report and that the person joins the list.
 * The site is static, so this is a soft gate: the PDF sits at an unlisted address that only appears
 * after a successful submission.
 */
export function ReportDownloadForm({ report, file, readyTitle = 'Your report is ready.', cta = 'Get the report' }: { report: string; file: string; readyTitle?: string; cta?: string }) {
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
        message: `Research download: ${report}. Newsletter: please add me to the monthly Agentic Finance newsletter.`,
      },
      formRef.current,
    );
    if (ok) track('report_download', { report });
  };

  if (state.status === 'success') {
    return (
      <div role="status" className="rounded-2xl border border-gold/40 bg-gold/[0.05] p-7 sm:p-10">
        <span className="flex size-12 items-center justify-center rounded-full bg-gold text-ink">
          <Icon name="check" size={22} />
        </span>
        <p className="mt-5 text-2xl font-semibold">{readyTitle}</p>
        <p className="mt-2 text-muted">You are on the list for the monthly Agentic Finance newsletter.</p>
        <ButtonLink href={file} file download icon="download" size="lg" className="mt-6">
          Download the PDF
        </ButtonLink>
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
      <Button type="submit" size="lg" icon="download" disabled={state.status === 'submitting'} aria-busy={state.status === 'submitting'}>
        {state.status === 'submitting' ? 'Sending…' : cta}
      </Button>
      <FormError state={state} />
    </form>
  );
}
