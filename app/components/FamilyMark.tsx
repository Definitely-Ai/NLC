/**
 * The Family Life ministry marks, straight off the church's brand proof
 * ("FamilyLife — Final Logo proofs and Colors").
 *
 * Family Life is the umbrella and wears a square; every ministry under it wears
 * a circle in its own brand colour. The initials and colours are fixed by the
 * proof — don't invent new ones without a new proof from the church.
 */

export type FamilyMarkName =
  | "family"
  | "parent"
  | "little"
  | "kidz"
  | "student"
  | "group";

type Mark = {
  /** The letters inside the badge. */
  initials: string;
  /** Full name as it is set on the proof. */
  name: string;
  /** Badge fill. */
  badge: string;
  /** Ink used for the initials, chosen for contrast against `badge`. */
  ink: string;
  /** Solid brand colour, for rules and accents elsewhere on the page. */
  accent: string;
};

export const familyMarks: Record<FamilyMarkName, Mark> = {
  family: {
    initials: "F|L",
    name: "Family Life",
    badge: "bg-sea-900",
    ink: "text-sand-50",
    accent: "bg-sea-900",
  },
  parent: {
    initials: "PL",
    name: "Parent Life",
    badge: "bg-sea-900",
    ink: "text-sand-50",
    accent: "bg-sea-900",
  },
  little: {
    initials: "LL",
    name: "Little Life",
    badge: "bg-sage-500",
    ink: "text-sand-50",
    accent: "bg-sage-500",
  },
  kidz: {
    initials: "KL",
    name: "Kidz Life",
    badge: "bg-sea-500",
    ink: "text-sand-50",
    accent: "bg-sea-500",
  },
  student: {
    initials: "SL",
    name: "Student Life",
    badge: "bg-gold-500",
    ink: "text-sand-50",
    accent: "bg-gold-500",
  },
  group: {
    initials: "GL",
    name: "Group Life",
    badge: "bg-sapphire-500",
    ink: "text-sand-50",
    accent: "bg-sapphire-500",
  },
};

export default function FamilyMark({
  name,
  size = 48,
  className = "",
}: {
  name: FamilyMarkName;
  size?: number;
  className?: string;
}) {
  const mark = familyMarks[name];
  // Family Life is the only square in the system; the rest are circles.
  const shape = name === "family" ? "rounded-md" : "rounded-full";

  return (
    <span
      aria-hidden="true"
      style={{ width: size, height: size, fontSize: size * 0.36 }}
      className={`inline-flex shrink-0 items-center justify-center font-sans font-bold tracking-tight ${shape} ${mark.badge} ${mark.ink} ${className}`}
    >
      {mark.initials}
    </span>
  );
}
