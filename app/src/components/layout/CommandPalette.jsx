import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { useNavigate } from 'react-router-dom'
import { projects, site } from '../../data'

export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)
  const navigate = useNavigate()

  const commands = useMemo(() => [
    ...site.nav.map((item) => ({ label: `Jump to ${item.label}`, hint: item.href, run: () => navigate(`/${item.href}`) })),
    ...projects.map((project) => ({ label: project.title, hint: 'project', run: () => navigate(`/projects/${project.slug}`) })),
    { label: 'Download resume', hint: 'PDF', run: () => window.open(site.resumeUrl, '_blank', 'noopener,noreferrer') },
    { label: 'Copy email address', hint: 'clipboard', run: () => navigator.clipboard.writeText(site.contact.email) },
  ], [navigate])

  const visible = commands.filter((command) => command.label.toLowerCase().includes(query.toLowerCase())).slice(0, 8)

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setOpen((value) => !value)
      }
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    const openPalette = () => setOpen(true)
    window.addEventListener('open-command-palette', openPalette)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('open-command-palette', openPalette)
    }
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const id = window.setTimeout(() => inputRef.current?.focus(), 40)
    return () => window.clearTimeout(id)
  }, [open])

  function choose(command) {
    command.run()
    setOpen(false)
    setQuery('')
  }

  return (
    <AnimatePresence>
      {open ? (
        <m.div className="command-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={() => setOpen(false)}>
          <m.div
            role="dialog"
            aria-modal="true"
            aria-label="Quick navigation"
            className="command-palette"
            initial={{ opacity: 0, y: -18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="command-palette__input">
              <span aria-hidden>⌘</span>
              <label htmlFor="command-search" className="sr-only">Search commands</label>
              <input ref={inputRef} id="command-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Jump to a section or project…" />
              <kbd>esc</kbd>
            </div>
            <div className="command-palette__results" role="listbox">
              {visible.length ? visible.map((command, index) => (
                <button key={`${command.label}-${index}`} type="button" onClick={() => choose(command)} role="option" aria-selected="false">
                  <span>{command.label}</span><small>{command.hint}</small>
                </button>
              )) : <p>No matching command.</p>}
            </div>
          </m.div>
        </m.div>
      ) : null}
    </AnimatePresence>
  )
}
