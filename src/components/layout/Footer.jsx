import { site } from '../../data'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container-page site-footer__inner">
        <p>{site.name}</p>
        <p>{site.location.display}</p>
        <a href="#main-content" className="focus-ring">Back to top</a>
      </div>
    </footer>
  )
}
