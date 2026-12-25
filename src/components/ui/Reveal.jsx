import { m } from 'framer-motion'

/**
 * Subtle fade-up when scrolled into view. `data-reveal` lets CSS force the final
 * state for reduced-motion and no-JS visitors (see styles/index.css and index.html),
 * which keeps server and client markup identical for hydration.
 */
export default function Reveal({ children, delay = 0, as = 'div', className }) {
  const Tag = m[as]
  return (
    <Tag
      data-reveal=""
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  )
}
