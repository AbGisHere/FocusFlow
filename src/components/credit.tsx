// The maker's credit: quiet, in the app's own type and colours, and a real
// link (rel="author") with a visible focus ring. Contrast at 70% foreground
// is above 7:1 on the background and the cards in both themes.
export function Credit({ className = "" }: { className?: string }) {
  return (
    <p className={`text-xs text-foreground/70 ${className}`}>
      by{" "}
      <a
        href="https://abgupta.me"
        rel="author"
        className="rounded-sm font-medium text-foreground underline decoration-foreground/30 underline-offset-2 transition-colors hover:text-primary hover:decoration-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        Abhinav Gupta
      </a>
    </p>
  )
}
