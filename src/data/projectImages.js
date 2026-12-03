const found = import.meta.glob('../assets/projects/*.{webp,png,jpg,jpeg}', { eager: true, query: '?url', import: 'default' })
export const projectImages = (id) =>
  Object.entries(found)
    .filter(([path]) => path.split('/').pop().replace(/\.[^.]+$/, '').match(new RegExp(`^${id}(-\\d+)?$`)))
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([, url]) => url)
