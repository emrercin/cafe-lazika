import Link from "next/link";

export function AnnouncementBar() {
  return (
    <div className="bg-primary text-primary-foreground">
      <p className="mx-auto flex min-h-10 max-w-6xl items-center justify-center px-4 py-2 text-center text-xs font-medium tracking-wide sm:text-sm">
        <span className="text-balance">Now accepting franchise applications</span>
        <Link
          href="/franchise"
          className="ml-2 underline decoration-accent/80 underline-offset-4 transition hover:decoration-primary-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          Learn more
        </Link>
      </p>
    </div>
  );
}
