import type { ReactNode } from 'react';
import { primaryActions } from '@/config/site';
import { getCurrentEdition } from '@/data/editions';
import { ButtonLink } from './Button';
import { Img } from './Img';
import { Container, Eyebrow } from './Layout';

type CtaBandProps = {
  eyebrow?: ReactNode;
  title?: ReactNode;
  body?: ReactNode;
  actions?: ReactNode;
  /** Centre the band's text and buttons. */
  centered?: boolean;
  /** A photo behind the band, darkened so the text stays readable. */
  image?: { src: string; position?: string };
};

/** Closing conversion band: invitation and partnership, always both. */
/** Centred everywhere (user, 26 Nov 2026); pass centered={false} only for a deliberate exception. */
export function CtaBand({ eyebrow, title, body, actions, centered = true, image }: CtaBandProps) {
  const current = getCurrentEdition();
  return (
    <section className="relative isolate overflow-hidden border-t border-line">
      <div aria-hidden className="absolute inset-0 -z-10 bg-ink-deep">
        {image ? (
          <>
            <Img src={image.src} alt="" fill sizes="100vw" position={image.position} className="object-cover" />
            <div className="absolute inset-0 bg-ink/65" />
          </>
        ) : null}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_80%_at_20%_100%,rgb(209_182_121/0.12),transparent_70%)]" />
      </div>
      <Container className="py-24 sm:py-32">
        <div className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
          <Eyebrow className={centered ? 'justify-center' : undefined}>{eyebrow ?? `${current.name} · ${current.dateLabel}`}</Eyebrow>
          <h2 className="display mt-6 text-[length:var(--text-display-md)]">
            {title ?? 'The people in the room are the point.'}
          </h2>
          <p className="lede mt-6">{body ?? 'Every guest is selected. Every invitation is personal. Every partner is introduced.'}</p>
          <div className={centered ? 'mt-10 flex flex-wrap justify-center gap-3' : 'mt-10 flex flex-wrap gap-3'}>
            {actions ?? (
              <>
                <ButtonLink href={primaryActions.invitation.href} size="lg">
                  {primaryActions.invitation.label}
                </ButtonLink>
                <ButtonLink href={primaryActions.partner.href} variant="outline" size="lg">
                  {primaryActions.partner.label}
                </ButtonLink>
              </>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
