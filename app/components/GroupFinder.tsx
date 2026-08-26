"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import BrandIcon from "./BrandIcon";
import type { Audience, Group, Meeting } from "../lib/groups";

export type GroupFinderLabels = {
  filterWho: string;
  filterWhen: string;
  all: string;
  audiences: Record<Audience, string>;
  meetings: Record<Meeting, string>;
  countOne: string;
  countMany: string;
  empty: string;
  reset: string;
  meetsIn: string;
  textLabel: string;
};

const audienceOrder: Audience[] = ["kids", "students", "youngAdults", "adults"];
const meetingOrder: Meeting[] = ["sunday", "wednesday", "ask"];

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
        active
          ? "border-sea-900 bg-sea-900 text-sand-50"
          : "border-sea-200 bg-white text-sea-800 hover:border-sea-400 hover:bg-sea-50"
      }`}
    >
      {children}
    </button>
  );
}

export default function GroupFinder({
  groups,
  labels,
}: {
  groups: Group[];
  labels: GroupFinderLabels;
}) {
  const [who, setWho] = useState<Audience | "all">("all");
  const [when, setWhen] = useState<Meeting | "all">("all");

  const visible = useMemo(
    () =>
      groups.filter(
        (g) =>
          (who === "all" || g.audience === who) &&
          (when === "all" || g.meeting === when),
      ),
    [groups, who, when],
  );

  return (
    <div>
      <div className="rounded-3xl border border-sea-100 bg-white p-6 shadow-sm sm:p-8">
        <fieldset>
          <legend className="text-xs font-semibold tracking-widest text-gold-600 uppercase">
            {labels.filterWho}
          </legend>
          <div className="mt-3 flex flex-wrap gap-2">
            <Chip active={who === "all"} onClick={() => setWho("all")}>
              {labels.all}
            </Chip>
            {audienceOrder.map((a) => (
              <Chip key={a} active={who === a} onClick={() => setWho(a)}>
                {labels.audiences[a]}
              </Chip>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-6">
          <legend className="text-xs font-semibold tracking-widest text-gold-600 uppercase">
            {labels.filterWhen}
          </legend>
          <div className="mt-3 flex flex-wrap gap-2">
            <Chip active={when === "all"} onClick={() => setWhen("all")}>
              {labels.all}
            </Chip>
            {meetingOrder.map((m) => (
              <Chip key={m} active={when === m} onClick={() => setWhen(m)}>
                {labels.meetings[m]}
              </Chip>
            ))}
          </div>
        </fieldset>
      </div>

      <p aria-live="polite" className="mt-6 text-sm font-semibold text-sea-800/75">
        {visible.length === 1
          ? labels.countOne
          : labels.countMany.replace("{n}", String(visible.length))}
      </p>

      {visible.length === 0 ? (
        <div className="mt-4 rounded-3xl border border-dashed border-sea-200 bg-white p-10 text-center">
          <p className="text-sea-800/75">{labels.empty}</p>
          <button
            type="button"
            onClick={() => {
              setWho("all");
              setWhen("all");
            }}
            className="mt-4 rounded-full bg-sea-800 px-6 py-2.5 font-semibold text-white transition-colors hover:bg-sea-700"
          >
            {labels.reset}
          </button>
        </div>
      ) : (
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((g) => (
            <article
              key={g.slug}
              className={`flex flex-col rounded-2xl p-7 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-sea-900/10 ${g.tint}`}
            >
              <div className="flex items-start justify-between gap-3">
                <p className="text-xs font-semibold tracking-widest text-gold-700 uppercase">
                  {g.who}
                </p>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sea-200/70 bg-white/70">
                  <BrandIcon name={g.icon} size={27} />
                </span>
              </div>

              <h3 className="mt-2 font-display text-2xl leading-tight font-semibold text-sea-900">
                {g.name}
              </h3>
              {g.tagline && (
                <p className="mt-1 font-display text-sea-800/70 italic">
                  {g.tagline}
                </p>
              )}

              <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-sea-900">
                <BrandIcon name="clock" size={17} />
                {g.when}
              </p>
              {g.where && (
                <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-sea-900">
                  <BrandIcon name="location" size={17} />
                  {labels.meetsIn} {g.where}
                </p>
              )}

              <p className="mt-3 leading-relaxed text-sea-800/75">{g.text}</p>

              {g.verse && (
                <p className="mt-3 font-display text-sea-800/70 italic">
                  {g.verse}
                </p>
              )}

              {g.highlights && (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {g.highlights.map((h) => (
                    <li
                      key={h}
                      className="rounded-full border border-sea-200/70 bg-white/70 px-3 py-1 text-xs font-semibold text-sea-800"
                    >
                      {h}
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-auto">
                {g.contacts && (
                  <p className="mt-5 text-sm text-sea-800/75">
                    {labels.textLabel}{" "}
                    {g.contacts.map((c, i) => (
                      <span key={c.phone}>
                        {i > 0 && " · "}
                        <a
                          href={`tel:+1${c.phone.replace(/\D/g, "")}`}
                          className="font-semibold text-sea-900 underline decoration-gold-500 underline-offset-2 hover:text-gold-700"
                        >
                          {c.name} {c.phone}
                        </a>
                      </span>
                    ))}
                  </p>
                )}

                {g.socials && (
                  <p className="mt-2 flex flex-wrap gap-x-4 text-sm">
                    {g.socials.map((s) => (
                      <a
                        key={s.href}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-gold-700 hover:text-gold-600"
                      >
                        {s.label} →
                      </a>
                    ))}
                  </p>
                )}

                {g.href && (
                  <Link
                    href={g.href}
                    className="mt-4 inline-block font-semibold text-gold-700 hover:text-gold-600"
                  >
                    {g.linkLabel}
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
