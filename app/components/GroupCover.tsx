import type { ArtMotif, Group } from "../lib/groups";

/**
 * Cover art for a Life Group.
 *
 * The church's printed flyers are the eventual artwork here. Until those image
 * files are committed to /public, each group draws an on-brand illustration
 * that echoes its flyer, so a card or a group page is never a grey box. Set
 * `image` on the group in app/lib/groups.ts and the photo takes over.
 */

const tones = {
  sea: { from: "#0e3d45", to: "#2a6168", ink: "#e0edea", accent: "#d5ab55" },
  sage: { from: "#3e6b52", to: "#619277", ink: "#e3eee6", accent: "#f6ecd6" },
  gold: { from: "#684a10", to: "#a8801f", ink: "#f6ecd6", accent: "#e2c377" },
  night: { from: "#082a30", to: "#14444c", ink: "#c2dad6", accent: "#d5ab55" },
  dawn: { from: "#7a5a4a", to: "#c9a08c", ink: "#fcfcfb", accent: "#f4f1e9" },
} as const;

function Motif({ motif, accent, ink }: { motif: ArtMotif; accent: string; ink: string }) {
  const soft = { stroke: ink, strokeWidth: 2, fill: "none", opacity: 0.55 };
  switch (motif) {
    case "anchor":
      return (
        <g>
          <path d="M200 44v104M200 44a13 13 0 100 26 13 13 0 000-26zM172 84h56" stroke={accent} strokeWidth="7" fill="none" strokeLinecap="round" />
          <path d="M150 118c0 34 22 52 50 52s50-18 50-52" stroke={accent} strokeWidth="7" fill="none" strokeLinecap="round" />
          <path d="M138 108l12 10 12-10M238 108l12 10 12-10" stroke={accent} strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M40 150c30-10 60 10 90 0s60-16 90-6 60 14 90 4" {...soft} />
          <path d="M30 170c30-10 60 10 90 0s60-16 90-6 60 14 90 4" {...soft} opacity={0.3} />
        </g>
      );
    case "question":
      return (
        <g>
          <circle cx="200" cy="105" r="60" stroke={accent} strokeWidth="6" fill="none" />
          <path d="M182 88a18 18 0 1128 15c-7 5-10 9-10 17" stroke={accent} strokeWidth="7" fill="none" strokeLinecap="round" />
          <circle cx="200" cy="136" r="5" fill={accent} />
          <path d="M60 60h44M60 78h30M296 140h44M310 158h30" {...soft} />
        </g>
      );
    case "mountains":
      return (
        <g>
          <path d="M200 40v96M176 74h48" stroke={accent} strokeWidth="7" strokeLinecap="round" />
          <path d="M60 178l70-74 38 40 42-52 60 86z" fill={ink} opacity="0.25" />
          <path d="M60 178l70-74 38 40 42-52 60 86" stroke={ink} strokeWidth="3" fill="none" opacity="0.6" />
          <path d="M150 178c14-22 34-30 50-46" {...soft} />
        </g>
      );
    case "sunrise":
      return (
        <g>
          <circle cx="200" cy="118" r="42" fill={accent} opacity="0.85" />
          <path d="M40 160h320" stroke={ink} strokeWidth="3" opacity="0.5" />
          <path d="M60 178c40-16 80 6 120-4s80-18 160 6" stroke={ink} strokeWidth="3" fill="none" opacity="0.45" />
          <path d="M200 44v20M148 62l12 16M252 62l-12 16M112 118H92M308 118h-20" stroke={ink} strokeWidth="4" strokeLinecap="round" opacity="0.6" />
        </g>
      );
    case "kids":
      return (
        <g>
          <path d="M200 46v104M172 92h56" stroke={accent} strokeWidth="8" strokeLinecap="round" />
          <ellipse cx="140" cy="86" rx="24" ry="13" fill={ink} opacity="0.5" transform="rotate(-32 140 86)" />
          <ellipse cx="120" cy="128" rx="24" ry="13" fill={ink} opacity="0.35" transform="rotate(18 120 128)" />
          <ellipse cx="262" cy="96" rx="24" ry="13" fill={ink} opacity="0.45" transform="rotate(28 262 96)" />
          <ellipse cx="282" cy="136" rx="24" ry="13" fill={ink} opacity="0.3" transform="rotate(-20 282 136)" />
          <path d="M120 180c30-26 60-26 80-26s50 0 80 26z" fill={ink} opacity="0.3" />
        </g>
      );
    case "students":
      return (
        <g>
          <path d="M120 150l80-42 80 42-80 42z" fill={ink} opacity="0.35" />
          <path d="M120 150l80-42 80 42-80 42z" stroke={accent} strokeWidth="5" fill="none" strokeLinejoin="round" />
          <path d="M264 158v34" stroke={accent} strokeWidth="5" strokeLinecap="round" />
          <path d="M200 56v34M170 72l14 16M230 72l-14 16" stroke={accent} strokeWidth="5" strokeLinecap="round" opacity="0.8" />
        </g>
      );
    case "women":
      return (
        <g>
          <circle cx="200" cy="96" r="34" stroke={accent} strokeWidth="6" fill="none" />
          <path d="M200 130v52M180 158h40" stroke={accent} strokeWidth="6" strokeLinecap="round" />
          <path d="M80 170c34-12 60-4 90-14M230 156c30 10 56 2 90 14" {...soft} />
        </g>
      );
    case "men":
      return (
        <g>
          <circle cx="188" cy="112" r="34" stroke={accent} strokeWidth="6" fill="none" />
          <path d="M216 84l40-40M232 44h24v24" stroke={accent} strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M80 176c34-12 60-4 90-14M230 162c30 10 56 2 90 14" {...soft} />
        </g>
      );
  }
}

export default function GroupCover({
  group,
  className = "",
  eager = false,
}: {
  group: Group;
  className?: string;
  eager?: boolean;
}) {
  if (group.image) {
    return (
      // Flyer artwork supplied by the church; a plain <img> matches the rest of the site.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={group.image}
        alt={group.name}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }

  const tone = tones[group.artTone];
  const gid = `gc-${group.slug}`;

  return (
    <svg
      viewBox="0 0 400 200"
      role="img"
      aria-label={group.name}
      preserveAspectRatio="xMidYMid slice"
      className={`h-full w-full ${className}`}
    >
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={tone.from} />
          <stop offset="100%" stopColor={tone.to} />
        </linearGradient>
      </defs>
      <rect width="400" height="200" fill={`url(#${gid})`} />
      <Motif motif={group.art} accent={tone.accent} ink={tone.ink} />
    </svg>
  );
}
