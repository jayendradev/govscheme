import type { CalendarEvent, CalendarEventKind } from "@/lib/i18n-pack";
import type { Locale } from "@/lib/locale";

type Labels = {
  heading: string;
  pending: string;
  exam: string;
  result: string;
  deadline: string;
  tentative: string;
};

type Props = {
  events: CalendarEvent[];
  locale: Locale;
  labels: Labels;
};

const KIND_ORDER: CalendarEventKind[] = ["exam", "tentative", "result", "deadline"];

function localeTag(locale: Locale): string {
  if (locale === "en") return "en-IN";
  if (locale === "mr") return "mr-IN";
  return "hi-IN";
}

function isoDate(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function parseDate(value: string): Date {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export default function ExamMonthCalendar({ events, locale, labels }: Props) {
  const tag = localeTag(locale);
  const byDate = new Map<string, CalendarEvent[]>();
  for (const event of events) {
    const list = byDate.get(event.date) ?? [];
    list.push(event);
    byDate.set(event.date, list);
  }
  const months = [...new Set(events.map((event) => event.date.slice(0, 7)))].sort().map((key) => {
    const [year, month] = key.split("-").map(Number);
    return { year, month: month - 1, key };
  });
  const sunday = new Date(2027, 0, 3);
  const weekdays = Array.from({ length: 7 }, (_, index) => {
    const day = new Date(sunday);
    day.setDate(sunday.getDate() + index);
    return new Intl.DateTimeFormat(tag, { weekday: "short" }).format(day);
  });
  const kindLabel = (kind: CalendarEventKind) => labels[kind];

  return (
    <section className="yb-monthcal" aria-label={labels.heading}>
      <h2>{labels.heading}</h2>
      <ul className="yb-monthcal-legend">
        {KIND_ORDER.map((kind) => (
          <li key={kind}>
            <i className={`is-${kind}`} />
            {kindLabel(kind)}
          </li>
        ))}
      </ul>
      {months.map((current) => {
        const first = new Date(current.year, current.month, 1);
        const startPad = first.getDay();
        const daysInMonth = new Date(current.year, current.month + 1, 0).getDate();
        const cells: Array<{ key: string; day?: number; iso?: string }> = [];
        for (let i = 0; i < startPad; i += 1) cells.push({ key: `${current.key}-pad-${i}` });
        for (let day = 1; day <= daysInMonth; day += 1) {
          const iso = isoDate(new Date(current.year, current.month, day));
          cells.push({ key: iso, day, iso });
        }
        while (cells.length % 7 !== 0) cells.push({ key: `${current.key}-end-${cells.length}` });
        const monthEvents = events.filter((event) => event.date.startsWith(current.key));
        const monthLabel = new Intl.DateTimeFormat(tag, { month: "long", year: "numeric" }).format(first);
        return (
          <div key={current.key} className="yb-monthcal-month">
            <h3>{monthLabel}</h3>
            <div className="yb-monthcal-week">
              {weekdays.map((day) => (
                <span key={`${current.key}-${day}`}>{day}</span>
              ))}
            </div>
            <div className="yb-monthcal-grid">
              {cells.map((cell) => {
                if (!cell.iso || !cell.day) return <span key={cell.key} className="yb-monthcal-pad" />;
                const dayEvents = byDate.get(cell.iso) ?? [];
                const kinds = KIND_ORDER.filter((kind) => dayEvents.some((event) => event.kind === kind));
                return (
                  <div
                    key={cell.key}
                    className={`yb-monthcal-day${dayEvents.length ? " has-event" : ""}`}
                    aria-label={`${cell.day} ${monthLabel}${dayEvents.length ? `, ${dayEvents.map((event) => event.title).join(", ")}` : ""}`}
                  >
                    <span className="yb-monthcal-num">{cell.day}</span>
                    <span className="yb-monthcal-chips">
                      {dayEvents.map((event) => (
                        <span key={`${event.date}-${event.title}`} className={`yb-monthcal-chip is-${event.kind}`}>
                          {event.title}
                        </span>
                      ))}
                    </span>
                    <span className="yb-monthcal-dots" aria-hidden="true">
                      {kinds.map((kind) => (
                        <i key={kind} className={`is-${kind}`} />
                      ))}
                    </span>
                  </div>
                );
              })}
            </div>
            <ul className="yb-monthcal-list">
              {monthEvents.map((event) => (
                <li key={`${event.date}-${event.title}`}>
                  <time dateTime={event.date}>
                    {new Intl.DateTimeFormat(tag, { day: "numeric", month: "short" }).format(parseDate(event.date))}
                  </time>
                  <span className={`yb-monthcal-chip is-${event.kind}`}>{kindLabel(event.kind)}</span>
                  {event.title}
                </li>
              ))}
            </ul>
          </div>
        );
      })}
      <p className="yb-monthcal-note">{labels.pending}</p>
    </section>
  );
}
