/** A file in public/, resolved against the build's base: "/media/x" on the site, "./media/x" in the claude.ai preview. */
export const asset = (path: string) => import.meta.env.BASE_URL + path.replace(/^\//, '')
