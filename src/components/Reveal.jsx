import { m } from 'framer-motion'

/** Subtle fade-up when scrolled into view (disabled for reduced-motion users). */
export default function Reveal({ children, delay = 0, as = 'div', className }) {
  const Tag = m[as]
  return (
    <Tag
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
