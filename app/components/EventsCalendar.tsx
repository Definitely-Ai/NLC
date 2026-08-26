"use client";

import { useMemo, useState } from "react";
import BrandIcon from "./BrandIcon";
import {
  audienceTone,
  coversDay,
  isMultiDay,
  parseDay,
  type ChurchEvent,
  type EventAudience,
} from "../lib/events";

export type CalendarLabels = {
  monthView: string;
  listView: string;
  filter: string;
  all: string;
  audiences: Record<EventAudience, string>;
  weekdays: string[];
  months: string[];
  prevMonth: string;
  nextMonth: string;
  today: string;
  nothingThisMonth: string;
  nothingMatches: string;
  reset: string;
  upcoming: string;
  past: string;
  allDay: string;
  jumpToNext: string;
  countOne: string;
  countMany: string;
  /** Standing weekly item shown under every month. */
  weeklyTitle: string;
  weeklyItems: { when: string; what: string }[];
};

const audienceOrder: EventAudience[] = [
  "everyone",
  "kids",
  "students",
  "youngAdults",
  "women",
];

/** Local midnight today — computed in the browser, so a static build never goes stale. */
function startOfToday(): Date {
  const n = new Date();
  return new Date(n.getFullYear(), n.getMonth(), n.getDate());
}

function sameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function EventLine({
  event,
  labels,
  compact = false,
}: {
  event: ChurchEvent;
  labels: CalendarLabels;
  compact?: boolean;
}) {
  const tone = audienceTone[event.audience];
  const start = parseDay(event.start);
  const end = event.end ? parseDay(event.end) : start;
  const dateText = isMultiDay(event)
    ? `${labels.months[start.getMonth()]} ${start.getDate()} – ${
        start.getMonth() === end.getMonth()
          ? end.getDate()
          : `${labels.months[end.getMonth()]} ${end.getDate()}`
      }`
    : `${labels.weekdays[start.getDay()]}, ${labels.months[start.getMonth()]} ${start.getDate()}`;

  return (
    <article
      className={`rounded-2xl border border-sea-100 bg-white p-5 shadow-sm ${
        compact ? "" : "sm:p-6"
      }`}
    >
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${tone.chip}`}
        >
          {labels.audiences[event.audience]}
        </span>
        <span className="text-xs font-semibold tracking-widest text-gold-700 uppercase">
          {dateText}
        </span>
      </div>

      <h3 className="mt-2 font-display text-xl font-semibold text-sea-900">
        {event.title}
      </h3>

      <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold text-sea-900">
        <span className="flex items-center gap-1.5">
          <BrandIcon name="clock" size={15} />
          {event.time ?? labels.allDay}
        </span>
        {event.where && (
          <span className="flex items-center gap-1.5">
            <BrandIcon name="location" size={15} />
            {event.where}
          </span>
        )}
      </div>

      {event.text && (
        <p className="mt-3 leading-relaxed text-sea-800/75">{event.text}</p>
      )}
      {event.note && (
        <p className="mt-3 rounded-xl bg-gold-100 px-4 py-2.5 text-sm font-semibold text-sea-900">
          {event.note}
        </p>
      )}
    </article>
  );
}

export default function EventsCalendar({
  events,
  labels,
}: {
  events: ChurchEvent[];
  labels: CalendarLabels;
}) {
  const today = useMemo(() => startOfToday(), []);

  const sorted = useMemo(
    () => [...events].sort((a, b) => a.start.localeCompare(b.start)),
    [events],
  );

  /** The first month that still has something in it — where a visitor wants to land. */
  const firstRelevant = useMemo(() => {
    const next = sorted.find(
      (e) => parseDay(e.end ?? e.start).getTime() >= today.getTime(),
    );
    const d = next ? parseDay(next.start) : today;
    return { year: d.getFullYear(), month: d.getMonth() };
  }, [sorted, today]);

  const [view, setView] = useState<"month" | "list">("month");
  const [cursor, setCursor] = useState(firstRelevant);
  const [audience, setAudience] = useState<EventAudience | "all">("all");
  const [selected, setSelected] = useState<string | null>(null);

  const filtered = useMemo(
    () => sorted.filter((e) => audience === "all" || e.audience === audience),
    [sorted, audience],
  );

  const upcoming = useMemo(
    () =>
      filtered.filter(
        (e) => parseDay(e.end ?? e.start).getTime() >= today.getTime(),
      ),
    [filtered, today],
  );

  // Build the month grid, padded to whole weeks.
  const grid = useMemo(() => {
    const first = new Date(cursor.year, cursor.month, 1);
    const startPad = first.getDay();
    const daysInMonth = new Date(cursor.year, cursor.month + 1, 0).getDate();
    const cells: (Date | null)[] = [];
    for (let i = 0; i < startPad; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++)
      cells.push(new Date(cursor.year, cursor.month, d));
    while (cells.length % 7 !== 0) cells.push(null);
    return cells;
  }, [cursor]);

  const monthEvents = useMemo(
    () =>
      filtered.filter((e) => {
        const s = parseDay(e.start);
        const en = parseDay(e.end ?? e.start);
        const monthStart = new Date(cursor.year, cursor.month, 1);
        const monthEnd = new Date(cursor.year, cursor.month + 1, 0);
        return s <= monthEnd && en >= monthStart;
      }),
    [filtered, cursor],
  );

  const selectedDate = selected ? parseDay(selected) : null;
  const selectedEvents = selectedDate
    ? filtered.filter((e) => coversDay(e, selectedDate))
    : [];

  const step = (delta: number) => {
    setSelected(null);
    setCursor((c) => {
      const d = new Date(c.year, c.month + delta, 1);
      return { year: d.getFullYear(), month: d.getMonth() };
    });
  };

  return (
    <div>
      {/* Controls */}
      <div className="rounded-3xl border border-sea-100 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            role="group"
            aria-label={labels.monthView + " / " + labels.listView}
            className="inline-flex rounded-full border border-sea-200 p-1"
          >
            {(["month", "list"] as const).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setView(v)}
                aria-pressed={view === v}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                  view === v
                    ? "bg-sea-900 text-sand-50"
                    : "text-sea-800 hover:bg-sea-50"
                }`}
              >
                {v === "month" ? labels.monthView : labels.listView}
              </button>
            ))}
          </div>

          {view === "month" && (
            <div className="flex w-full flex-wrap items-center justify-center gap-2 sm:w-auto">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label={labels.prevMonth}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-sea-200 text-sea-800 transition-colors hover:bg-sea-50"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>
              <p
                aria-live="polite"
                className="order-first w-full text-center font-display text-xl font-semibold text-sea-900 sm:order-none sm:w-auto sm:min-w-44"
              >
                {labels.months[cursor.month]} {cursor.year}
              </p>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label={labels.nextMonth}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-sea-200 text-sea-800 transition-colors hover:bg-sea-50"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9 6l6 6-6 6" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelected(null);
                  setCursor(firstRelevant);
                }}
                className="rounded-full border border-sea-200 px-4 py-2 text-sm font-semibold text-sea-800 transition-colors hover:bg-sea-50"
              >
                {labels.jumpToNext}
              </button>
            </div>
          )}
        </div>

        <fieldset className="mt-5 border-t border-sea-100 pt-5">
          <legend className="text-xs font-semibold tracking-widest text-gold-600 uppercase">
            {labels.filter}
          </legend>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setAudience("all")}
              aria-pressed={audience === "all"}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                audience === "all"
                  ? "border-sea-900 bg-sea-900 text-sand-50"
                  : "border-sea-200 bg-white text-sea-800 hover:bg-sea-50"
              }`}
            >
              {labels.all}
            </button>
            {audienceOrder.map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => setAudience(a)}
                aria-pressed={audience === a}
                className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                  audience === a
                    ? "border-sea-900 bg-sea-900 text-sand-50"
                    : "border-sea-200 bg-white text-sea-800 hover:bg-sea-50"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-2.5 w-2.5 rounded-full ${audienceTone[a].dot}`}
                />
                {labels.audiences[a]}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      {/* Month grid */}
      {view === "month" ? (
        <div className="mt-6">
          <div className="overflow-x-auto">
            <div className="min-w-[38rem]">
              <div className="grid grid-cols-7 gap-1.5">
                {labels.weekdays.map((w) => (
                  <div
                    key={w}
                    className="pb-2 text-center text-xs font-semibold tracking-widest text-sea-800/70 uppercase"
                  >
                    {w.slice(0, 3)}
                  </div>
                ))}
                {grid.map((day, i) => {
                  if (!day)
                    return (
                      <div
                        key={`pad-${i}`}
                        className="min-h-24 rounded-xl bg-sand-100/40"
                      />
                    );
                  const dayEvents = filtered.filter((e) => coversDay(e, day));
                  const isToday = sameDay(day, today);
                  const iso = `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, "0")}-${String(day.getDate()).padStart(2, "0")}`;
                  const isSelected = selected === iso;
                  const isWednesday = day.getDay() === 3;
                  return (
                    <button
                      key={iso}
                      type="button"
                      onClick={() =>
                        setSelected(isSelected ? null : dayEvents.length ? iso : null)
                      }
                      aria-pressed={isSelected}
                      aria-label={`${labels.months[day.getMonth()]} ${day.getDate()}${
                        dayEvents.length
                          ? ` — ${dayEvents.length === 1 ? labels.countOne : labels.countMany.replace("{n}", String(dayEvents.length))}`
                          : ""
                      }`}
                      className={`min-h-24 rounded-xl border p-2 text-left transition-colors ${
                        isSelected
                          ? "border-sea-900 bg-sea-50"
                          : dayEvents.length
                            ? "border-sea-100 bg-white hover:bg-sea-50"
                            : "border-transparent bg-sand-100/60"
                      } ${dayEvents.length ? "cursor-pointer" : "cursor-default"}`}
                    >
                      <span
                        className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-sm font-semibold ${
                          isToday
                            ? "bg-gold-500 text-sea-950"
                            : "text-sea-900"
                        }`}
                      >
                        {day.getDate()}
                      </span>
                      {isWednesday && (
                        <span className="mt-1 block truncate text-[0.65rem] font-semibold text-sage-700">
                          {labels.weeklyItems[0]?.what}
                        </span>
                      )}
                      <span className="mt-1 block space-y-1">
                        {dayEvents.slice(0, 2).map((e) => (
                          <span
                            key={e.id}
                            className={`block truncate rounded px-1.5 py-0.5 text-[0.7rem] font-semibold ${audienceTone[e.audience].chip}`}
                          >
                            {e.title}
                          </span>
                        ))}
                        {dayEvents.length > 2 && (
                          <span className="block px-1.5 text-[0.7rem] font-semibold text-sea-800/70">
                            +{dayEvents.length - 2}
                          </span>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Selected day, or the whole month */}
          <div className="mt-6 space-y-4">
            {selectedEvents.length > 0
              ? selectedEvents.map((e) => (
                  <EventLine key={e.id} event={e} labels={labels} />
                ))
              : monthEvents.length > 0
                ? monthEvents.map((e) => (
                    <EventLine key={e.id} event={e} labels={labels} />
                  ))
                : (
                    <p className="rounded-2xl border border-dashed border-sea-200 bg-white p-8 text-center text-sea-800/75">
                      {audience === "all"
                        ? labels.nothingThisMonth
                        : labels.nothingMatches}
                    </p>
                  )}
          </div>
        </div>
      ) : (
        /* List view */
        <div className="mt-6 space-y-4">
          <p aria-live="polite" className="text-sm font-semibold text-sea-800/75">
            {upcoming.length === 1
              ? labels.countOne
              : labels.countMany.replace("{n}", String(upcoming.length))}
          </p>
          {upcoming.length > 0 ? (
            upcoming.map((e) => (
              <EventLine key={e.id} event={e} labels={labels} />
            ))
          ) : (
            <p className="rounded-2xl border border-dashed border-sea-200 bg-white p-8 text-center text-sea-800/75">
              {labels.nothingMatches}
            </p>
          )}
        </div>
      )}

      {/* Every week, without fail */}
      <div className="mt-8 rounded-3xl bg-sea-900 p-7 sm:p-8">
        <p className="text-xs font-semibold tracking-widest text-gold-300 uppercase">
          {labels.weeklyTitle}
        </p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-3">
          {labels.weeklyItems.map((w) => (
            <li key={w.when} className="rounded-2xl bg-sea-800/60 p-4">
              <p className="font-display text-lg font-semibold text-sand-50">
                {w.when}
              </p>
              <p className="mt-1 text-sm text-sand-100/80">{w.what}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
