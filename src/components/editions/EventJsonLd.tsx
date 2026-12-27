import type { LandingFaq } from '@/data/event-landing';
import { contextLine, eventSchemaDates, type Upcoming2027 } from '@/data/upcoming-2027';
import { absoluteUrl } from '@/lib/paths';
import { JsonLd } from '../ui/JsonLd';

/** The FAQ and Event structured data every 2027 event page carries. */
export function EventJsonLd({ event, faqs }: { event: Upcoming2027; faqs: LandingFaq[] }) {
  return (
    <JsonLd
      data={[
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        },
        {
          '@context': 'https://schema.org',
          '@type': 'Event',
          name: event.name,
          description: `${event.subtitle} ${contextLine(event, true)}, ${event.city}.`,
          ...eventSchemaDates(event),
          eventStatus: 'https://schema.org/EventScheduled',
          eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
          location: { '@type': 'Place', name: event.venue?.name ?? event.city, address: { '@type': 'PostalAddress', addressLocality: event.city, addressCountry: event.country } },
          image: [absoluteUrl(event.image.src)],
          url: absoluteUrl(event.path),
          organizer: { '@type': 'Organization', name: 'More & More', url: 'https://mnm.live' },
          ...(event.attendees ? { maximumAttendeeCapacity: event.attendees } : {}),
          ...(event.luma ? { offers: { '@type': 'Offer', url: event.luma.url, price: 0, priceCurrency: 'USD', availability: 'https://schema.org/InStock' } } : {}),
        },
      ]}
    />
  );
}
