export function Section({ id, children, className = '' }) {
  return (
    <section id={id} className={`section-pad ${className}`}>
      <div className="container-page">{children}</div>
    </section>
  )
}
