export function SkipLink() {
  return (
    <a
      href="#main-content"
      className="fixed left-4 top-4 z-[100] -translate-y-32 rounded-[2px] bg-lime px-4 py-3 font-body text-sm font-semibold text-background transition-transform duration-200 focus:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
    >
      Skip to main content
    </a>
  );
}
