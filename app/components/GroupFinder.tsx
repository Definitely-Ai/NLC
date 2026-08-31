"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import BrandIcon from "./BrandIcon";
import GroupCover from "./GroupCover";
import {
  groupHref,
  meetingDays,
  type Group,
  type LifeStage,
  type Meeting,
} from "../lib/groups";

export type GroupFinderLabels = {
  stageQuestion: string;
  stageHint: string;
  whenQuestion: string;
  anyone: string;
  anytime: string;
  stages: Record<LifeStage, string>;
  meetings: Record<Meeting, string>;
  countOne: string;
  countMany: string;
  empty: string;
  reset: string;
  meetsIn: string;
  seeGroup: string;
};

/** Order the chips run in — broadest first, so nobody has to hunt. */
const stageOrder: LifeStage[] = [
  "new",
  "parents",
  "teens",
  "youngPro",
  "couples",
  "women",
  "men",
];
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
  locale,
}: {
  groups: Group[];
  labels: GroupFinderLabels;
  locale: "en" | "es";
}) {
  const [stage, setStage] = useState<LifeStage | "all">("all");
  const [when, setWhen] = useState<Meeting | "all">("all");

  const visible = useMemo(
    () =>
      groups.filter(
        (g) =>
          (stage === "all" || g.stages.includes(stage)) &&
          (when === "all" || meetingDays(g).includes(when)),
      ),
    [groups, stage, when],
  );

  return (
    <div>
      <div className="rounded-3xl border border-sea-100 bg-white p-6 shadow-sm sm:p-8">
        <fieldset>
          <legend className="font-display text-xl font-semibold text-sea-900">
            {labels.stageQuestion}
          </legend>
          <p className="mt-1 text-sm text-sea-800/75">{labels.stageHint}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Chip active={stage === "all"} onClick={() => setStage("all")}>
              {labels.anyone}
            </Chip>
            {stageOrder.map((s) => (
              <Chip key={s} active={stage === s} onClick={() => setStage(s)}>
                {labels.stages[s]}
              </Chip>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-7 border-t border-sea-100 pt-6">
          <legend className="font-display text-xl font-semibold text-sea-900">
            {labels.whenQuestion}
          </legend>
          <div className="mt-4 flex flex-wrap gap-2">
            <Chip active={when === "all"} onClick={() => setWhen("all")}>
              {labels.anytime}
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
              setStage("all");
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
            <Link
              key={g.slug}
              href={groupHref(g, locale)}
              className="group flex flex-col overflow-hidden rounded-2xl border border-sea-100 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-sea-900/10"
            >
              <div className="aspect-[3/2] w-full overflow-hidden">
                <GroupCover group={g} />
              </div>

              <div className={`flex flex-1 flex-col p-6 ${g.tint}`}>
                <div className="flex items-start justify-between gap-3">
                  <p className="text-xs font-semibold tracking-widest text-gold-700 uppercase">
                    {g.who}
                  </p>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-sea-200/70 bg-white/70">
                    <BrandIcon name={g.icon} size={22} />
                  </span>
                </div>

                <h3 className="mt-2 font-display text-xl leading-tight font-semibold text-sea-900">
                  {g.name}
                </h3>
                {g.tagline && (
                  <p className="mt-1 font-display text-sm text-sea-800/75 italic">
                    {g.tagline}
                  </p>
                )}

                <ul className="mt-3 space-y-1">
                  {g.times.map((t) => (
                    <li
                      key={t.label}
                      className="flex items-start gap-2 text-sm font-semibold text-sea-900"
                    >
                      <span className="mt-0.5 shrink-0">
                        <BrandIcon name="clock" size={16} />
                      </span>
                      <span>
                        {t.label}
                        {t.note && (
                          <span className="font-normal text-sea-800/75">
                            {" "}
                            · {t.note}
                          </span>
                        )}
                        {t.where && (
                          <span className="block font-normal text-sea-800/75">
                            {labels.meetsIn} {t.where}
                          </span>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>

                <p className="mt-3 text-sm leading-relaxed text-sea-800/75">
                  {g.text}
                </p>

                <p className="mt-auto pt-4 text-sm font-semibold text-gold-700 group-hover:text-gold-600">
                  {labels.seeGroup} →
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
