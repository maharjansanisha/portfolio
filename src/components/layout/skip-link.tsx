/** Hidden until focused. The target needs `id="content"` and `tabIndex={-1}`. */
export function SkipLink() {
  return (
    <a
      href="#content"
      className="sr-only rounded-control bg-ink px-4 py-3 text-label text-canvas focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-30"
    >
      Skip to content
    </a>
  );
}
