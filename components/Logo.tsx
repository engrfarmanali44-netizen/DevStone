/* eslint-disable @next/next/no-img-element */

export function LogoMark({ size = 34 }: { size?: number }) {
  return (
    <svg aria-hidden="true" height={size} viewBox="0 0 40 40" width={size}>
      <rect fill="#1673ff" height="40" rx="1.5" width="11" x="0" />
      <path d="M14 0h5a19 19 0 0 1 19 19.2H14Z" fill="currentColor" />
      <path d="M14 21h24A19 19 0 0 1 19 40h-5Z" fill="#7ab8ff" />
    </svg>
  );
}

export default function Logo({
  name,
  logo,
  tone = "light",
}: {
  name: string;
  logo?: string;
  tone?: "light" | "dark";
}) {
  if (logo) {
    return <img alt={name} className="logo-image" src={logo} />;
  }

  const [first, ...rest] = name.split(" ");

  return (
    <span className={`logo logo-${tone}`}>
      <LogoMark />
      <span className="logo-text">
        <span className="logo-first">{first}</span>
        {rest.length ? <> {rest.join(" ")}</> : null}
      </span>
    </span>
  );
}
