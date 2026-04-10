import { useCallback, useEffect, useId, useState } from 'react'
import { MaterialIcon } from '../components/MaterialIcon'
import type { LandingCtaHandlers } from '../hooks/useLandingCta'

const navLinks = [
  { href: '#inicio', label: 'Início', current: true },
  { href: '#recursos', label: 'Recursos', current: false },
  { href: '#precos', label: 'Preços', current: false },
] as const

type NavbarProps = Pick<LandingCtaHandlers, 'onBookDemo'>

export function Navbar({ onBookDemo }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const menuId = useId()

  const closeMobile = useCallback(() => setMobileOpen(false), [])

  useEffect(() => {
    if (!mobileOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMobile()
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [mobileOpen, closeMobile])

  return (
    <header className="fixed top-0 z-50 w-full bg-surface-container-high/60 shadow-[0px_24px_48px_rgba(166,165,255,0.08)] backdrop-blur-[20px]">
      <nav
        className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4"
        aria-label="Principal"
      >
        <a href="#inicio" className="flex items-center gap-2">
          <MaterialIcon name="layers" className="text-2xl text-primary" />
          <span className="font-headline text-xl font-black tracking-tighter text-on-surface">
            OBSIDIAN POS
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) =>
            link.current ? (
              <a
                key={link.href}
                href={link.href}
                className="font-headline border-b-2 border-primary pb-1 text-lg font-semibold tracking-tight text-primary"
              >
                {link.label}
              </a>
            ) : (
              <a
                key={link.href}
                href={link.href}
                className="font-headline text-lg font-medium tracking-tight text-on-surface-variant transition-all duration-300 hover:text-on-surface"
              >
                {link.label}
              </a>
            ),
          )}
          <button
            type="button"
            onClick={onBookDemo}
            className="rounded-md bg-primary px-5 py-2 font-bold text-on-primary-fixed transition-all hover:scale-105 active:scale-95"
          >
            Agendar Demo
          </button>
        </div>

        <button
          type="button"
          className="inline-flex text-on-surface md:hidden"
          aria-expanded={mobileOpen}
          aria-controls={menuId}
          aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setMobileOpen((o) => !o)}
        >
          <MaterialIcon name={mobileOpen ? 'close' : 'menu'} className="text-3xl" />
        </button>
      </nav>

      {mobileOpen ? (
        <div
          id={menuId}
          className="border-t border-outline-variant/20 bg-surface-container-high/95 px-6 py-6 backdrop-blur-[20px] md:hidden"
          role="dialog"
          aria-modal="true"
        >
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMobile}
                className={`font-headline text-lg tracking-tight ${
                  link.current ? 'font-semibold text-primary' : 'text-on-surface-variant'
                }`}
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                closeMobile()
                onBookDemo()
              }}
              className="signature-glow w-full rounded-md py-3 font-bold text-on-primary-fixed"
            >
              Agendar Demo
            </button>
          </div>
        </div>
      ) : null}
    </header>
  )
}
