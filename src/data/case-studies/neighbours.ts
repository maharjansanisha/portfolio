/**
 * The case studies either side of `slug`. As in the reference, the list does not
 * wrap: the first has no previous one and the last has no next one.
 */
export function neighbours<T extends { slug: string }>(slug: string, ordered: readonly T[]) {
  const index = ordered.findIndex((entry) => entry.slug === slug);

  return {
    previous: index > 0 ? ordered[index - 1] : undefined,
    next: index >= 0 ? ordered[index + 1] : undefined,
  };
}
