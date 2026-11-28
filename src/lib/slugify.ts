export function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export async function uniqueSlug(
  base: string,
  exists: (slug: string) => Promise<boolean>
) {
  let slug = slugify(base) || `post-${Date.now()}`;
  let attempt = 1;
  while (await exists(slug)) {
    attempt += 1;
    slug = `${slugify(base)}-${attempt}`;
  }
  return slug;
}
