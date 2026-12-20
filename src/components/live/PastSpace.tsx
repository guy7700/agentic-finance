import { liveDate, type LiveItem } from '@/data/live';
import { Img } from '../ui/Img';

/** A past X Space with its artwork and headline figures, for /live/virtual-events/. */
export function PastSpace({ item }: { item: LiveItem }) {
  return (
    <article className="grid gap-8 overflow-hidden rounded-2xl border border-line bg-ink-card p-5 sm:p-6 md:grid-cols-[minmax(0,320px)_minmax(0,1fr)] md:gap-10 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] lg:p-8">
      {item.image ? (
        <div className="overflow-hidden rounded-xl border border-line">
          <Img
            src={item.image.src}
            alt={item.image.alt}
            width={item.image.width}
            height={item.image.height}
            sizes="(min-width: 1024px) 380px, (min-width: 768px) 320px, 100vw"
            className="h-auto w-full"
          />
        </div>
      ) : null}
      <div className="flex min-w-0 flex-col justify-center">
        <p className="mono-label">
          <time dateTime={liveDate(item).iso}>{liveDate(item).long}</time> · X Spaces
        </p>
        <h3 className="mt-3 text-2xl font-semibold leading-snug sm:text-3xl">{item.title}</h3>
        <p className="mt-4 max-w-xl leading-relaxed text-muted">{item.summary}</p>
        {item.stats?.length ? (
          <dl className="mt-8 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-line bg-line">
            {item.stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse bg-ink-card px-4 py-5">
                <dt className="mt-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted">{s.label}</dt>
                <dd className="serif-figure whitespace-nowrap text-xl leading-none text-paper sm:text-3xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
        {item.cohost ? (
          <p className="mt-6 text-sm text-muted">
            Co-hosted with {item.cohost.name}:{' '}
            <a href={item.cohost.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-gold hover:text-gold-bright">
              {item.cohost.handle}
            </a>
          </p>
        ) : null}
      </div>
    </article>
  );
}
