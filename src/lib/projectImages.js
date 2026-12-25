// Project screenshots in src/assets/projects/ are optimised at build time by vite-imagetools:
// each one becomes AVIF + WebP + JPEG at three widths, served through <picture>.
const modules = import.meta.glob('../assets/projects/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
  query: { w: '640;960;1280', format: 'avif;webp;jpg', as: 'picture' },
})

const byFileName = Object.fromEntries(
  Object.entries(modules).map(([path, picture]) => [path.split('/').pop(), picture]),
)

/** Returns `{ sources, img }` for a file name such as "marketlens.png", or undefined. */
export function getProjectImage(fileName) {
  return byFileName[fileName]
}
