export function GlassCard({
  as: Tag = 'div',
  strong = false,
  className = '',
  children,
  ...props
}) {
  return (
    <Tag
      className={`${strong ? 'glass-strong' : 'glass'} rounded-[var(--radius)] ${className}`}
      {...props}
    >
      {children}
    </Tag>
  )
}
