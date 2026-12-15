import Image from "next/image";

/**
 * Official Zebu Trading brand mark and full logo with wordmark.
 */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/zebu-logo-mark.svg"
      alt=""
      aria-hidden="true"
      width={500}
      height={320}
      className={`h-full w-auto shrink-0 ${className}`}
    />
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
  const src = compact ? "/zebu-logo-mark.svg" : "/zebu-logo-full.svg";
  const width = compact ? 500 : 900;
  const height = compact ? 320 : 330;

  if (tone === "light") {
    return (
      <span className={`inline-flex items-center rounded-xl bg-white px-3.5 py-2 ${className}`}>
        <Image
          src={src}
          alt="Zebu Trading"
          width={width}
          height={height}
          priority
          className="h-full w-auto shrink-0"
        />
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center dark:rounded-xl dark:bg-white dark:px-3 dark:py-1.5 ${className}`}>
      <Image
        src={src}
        alt="Zebu Trading"
        width={width}
        height={height}
        priority
        className="h-full w-auto shrink-0"
      />
    </span>
  );
}
