const iconPaths = {
  kids: "/icons/ministries/kids.svg",
  students: "/icons/ministries/students.svg",
  women: "/icons/ministries/women.svg",
  men: "/icons/ministries/men.svg",
  groups: "/icons/ministries/groups.svg",
  worship: "/icons/ministries/worship.svg",
  calendar: "/icons/utility/calendar.svg",
  clock: "/icons/utility/clock.svg",
  location: "/icons/utility/location.svg",
  phone: "/icons/utility/phone.svg",
  email: "/icons/utility/email.svg",
  giving: "/icons/utility/giving.svg",
} as const;

export type BrandIconName = keyof typeof iconPaths;

type BrandIconProps = {
  name: BrandIconName;
  label?: string;
  size?: number;
  className?: string;
};

export default function BrandIcon({
  name,
  label,
  size = 28,
  className,
}: BrandIconProps) {
  return (
    // The SVG files are small, immutable brand assets; optimization adds no value.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={iconPaths[name]}
      alt={label ?? ""}
      aria-hidden={label ? undefined : true}
      width={size}
      height={size}
      className={className}
      decoding="async"
    />
  );
}
