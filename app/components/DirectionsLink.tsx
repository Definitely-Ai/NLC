"use client";

/**
 * The church address, as a tap-for-directions link.
 *
 * One href works everywhere: the Google Maps universal directions URL opens the
 * Maps app on Android, and a real map in any desktop browser. On Apple devices
 * we swap it at click time for the maps.apple.com equivalent, which hands off
 * to the built-in Maps app instead of a mobile web page.
 */

const destination = "3971 Via Del Rey, Bonita Springs, FL 34134";

/** Works on Android and every desktop browser; also the no-JS fallback. */
export const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  destination,
)}`;

const appleHref = `https://maps.apple.com/?daddr=${encodeURIComponent(destination)}`;

function isApple() {
  if (typeof navigator === "undefined") return false;
  // iPadOS reports itself as a Mac, so the touch check catches it too.
  return (
    /iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent) &&
    /Apple/.test(navigator.vendor ?? "")
  );
}

export default function DirectionsLink({
  children,
  className = "",
  label = "Get directions",
}: {
  children: React.ReactNode;
  className?: string;
  /** Screen-reader label — pass the Spanish one on /es pages. */
  label?: string;
}) {
  return (
    <a
      href={directionsHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      onClick={(e) => {
        if (isApple()) {
          e.preventDefault();
          window.open(appleHref, "_blank", "noopener,noreferrer");
        }
      }}
      className={className}
    >
      {children}
    </a>
  );
}
