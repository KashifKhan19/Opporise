// Generic string -> URL-slug helper. Shared by any "browse by X" grouping
// page (currently country grouping for Government Jobs, organization
// grouping for Pakistan Jobs) so every one of them slugs identically.
export function slugify(value) {
  return (value || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
