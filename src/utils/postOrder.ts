export const getPostNumber = (id: string): string | undefined =>
  /^(\d+)(?:-|$)/.exec(id)?.[1];

export const sortPostsByNumber = <T extends { id: string }>(posts: T[]): T[] =>
  [...posts].sort((a, b) => {
    const aNumber = getPostNumber(a.id);
    const bNumber = getPostNumber(b.id);

    if (!aNumber) return bNumber ? 1 : a.id.localeCompare(b.id);
    if (!bNumber) return -1;

    return Number(bNumber) - Number(aNumber) || a.id.localeCompare(b.id);
  });
