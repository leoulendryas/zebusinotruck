/**
 * Vector re-draw of the Zebu mark (gear ring + truck) so the site works
 * before the official logo file is dropped in. To use the official artwork,
 * export it as SVG and replace the contents of <LogoMark />.
 */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
      {/* gear teeth: a thick dashed ring reads as cogs */}
      <circle
        cx="32"
        cy="32"
        r="26"
        stroke="#e01b24"
        strokeWidth="7"
        strokeDasharray="4.4 3.768"
      />
      <circle cx="32" cy="32" r="21.6" stroke="#e01b24" strokeWidth="3.2" />
      {/* truck, cab facing right */}
      <g transform="translate(32 33.2) scale(0.74) translate(-30.25 -33.7)">
        <path
          fill="#e01b24"
          fillRule="evenodd"
          d="M13 41V29.5C13 28.1 14.1 27 15.5 27H27L31.2 20.8C31.7 20.3 32.3 20 33 20H44C46 20 47.5 21.6 47.5 23.5V41Z M33.6 23.5H43.2C43.7 23.5 44 23.8 44 24.3V28.6H31Z"
        />
        <circle cx="21.5" cy="42" r="4.4" fill="currentColor" />
        <circle cx="39.5" cy="42" r="4.4" fill="currentColor" />
      </g>
    </svg>
  );
}

export function Logo({
  className = "h-10",
  tone = "dark",
  compact = false,
}: {
  className?: string;
  tone?: "dark" | "light";
  compact?: boolean;
}) {
  const text = tone === "dark" ? "text-ink" : "text-white";
  return (
    <span className={`inline-flex items-center gap-2.5 ${text} ${className}`}>
      <LogoMark className="h-full w-auto shrink-0" />
      <span className="flex flex-col justify-center leading-none">
        <span
          className="display text-[1.55em] text-zebu"
          style={{ fontSize: "1.45rem", transform: "skewX(-8deg)", transformOrigin: "left bottom" }}
        >
          Zebu
        </span>
        <span className="mt-0.5 text-[0.72rem] font-medium tracking-[0.34em]">Trading</span>
        {!compact && (
          <span className="mt-1 hidden text-[0.56rem] font-medium tracking-wide opacity-70 sm:block">
            Sino truck spare parts
          </span>
        )}
      </span>
    </span>
  );
}
