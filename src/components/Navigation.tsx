import { useEffect, useId, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import jadooLogo from '~/assets/jadoo_logo.svg'
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTrigger,
} from '@/components/ui/drawer'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { label: 'Destinations', href: '#' },
  { label: 'Hotels', href: '#' },
  { label: 'Fights', href: '#' },
  { label: 'Bookings', href: '#' },
  { label: 'Login', href: '#' },
] as const

const signUpButtonClass =
  'font-ui inline-flex items-center justify-center rounded-[5px] border border-solid border-brand-charcoal bg-transparent px-5 py-[5px] text-[17px] font-normal text-brand-charcoal transition-opacity hover:opacity-80'

function NavLinksRow({
  className,
  onNavigate,
}: {
  className?: string
  onNavigate?: () => void
}) {
  return (
    <ul className={className}>
      {NAV_LINKS.map(({ label, href }) => (
        <li key={label}>
          <a
            href={href}
            className="font-ui text-[17px] font-normal text-brand-charcoal transition-opacity hover:opacity-80"
            onClick={onNavigate}
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
  )
}

function CaretDown({ open }: { open: boolean }) {
  return (
    <svg
      className={`size-4 shrink-0 text-brand-charcoal transition-transform duration-200 ${
        open ? 'rotate-180' : ''
      }`}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M4 6L8 10L12 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

type Locale = 'EN' | 'FR'

function LanguageSelector({
  className,
  onPick,
  alignMenu = 'end',
}: {
  className?: string
  onPick?: () => void
  alignMenu?: 'end' | 'center'
}) {
  const [open, setOpen] = useState(false)
  const [locale, setLocale] = useState<Locale>('EN')
  const rootRef = useRef<HTMLDivElement>(null)
  const listId = useId()

  useEffect(() => {
    if (!open) return
    const onPointerDown = (e: PointerEvent) => {
      if (rootRef.current?.contains(e.target as Node)) return
      setOpen(false)
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const select = (next: Locale) => {
    setLocale(next)
    setOpen(false)
    onPick?.()
  }

  return (
    <div ref={rootRef} className={`relative ${className ?? ''}`}>
      <button
        type="button"
        className="font-ui flex min-w-[50px] items-center gap-1 text-[17px] font-normal text-brand-charcoal"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={listId}
        onClick={() => setOpen((v) => !v)}
      >
        {locale}
        <CaretDown open={open} />
      </button>
      {open ? (
        <ul
          id={listId}
          role="listbox"
          aria-label="Language"
          className={`absolute top-full z-[60] mt-1 min-w-[5.5rem] rounded border border-brand-charcoal/15 bg-brand-white py-1 shadow-md ${
            alignMenu === 'center'
              ? 'left-1/2 right-auto -translate-x-1/2'
              : 'right-0'
          }`}
        >
          {(['EN', 'FR'] as const).map((code) => (
            <li key={code} role="presentation">
              <button
                type="button"
                role="option"
                aria-selected={locale === code}
                className="font-ui flex w-full items-center px-3 py-2 text-left text-[17px] font-normal text-brand-charcoal hover:bg-brand-charcoal/5"
                onClick={() => select(code)}
              >
                {code}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}

export function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const drawerContentId = useId()

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const onChange = () => {
      if (mq.matches) setMobileOpen(false)
    }
    mq.addEventListener('change', onChange)
    onChange()
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const closeMobile = () => setMobileOpen(false)

  return (
    <Drawer
      direction="right"
      open={mobileOpen}
      onOpenChange={setMobileOpen}
      modal
      repositionInputs={false}
    >
      <header className="relative z-40">
        <div className="flex items-center justify-between gap-4 py-5 lg:py-6">
          <Link to="/" className="shrink-0">
            <img
              src={jadooLogo}
              alt="Jadoo"
              width={115}
              height={34}
              className="h-[28px] w-auto lg:h-[34px]"
            />
          </Link>

          <nav
            className="font-ui hidden items-center gap-10 lg:flex"
            aria-label="Main"
          >
            <NavLinksRow className="flex items-center gap-12" />
            <div className="flex items-center gap-8">
              <a href="#" className={signUpButtonClass}>
                Sign Up
              </a>
              <LanguageSelector />
            </div>
          </nav>

          <DrawerTrigger asChild>
            <button
              type="button"
              className="relative z-[60] flex h-11 w-11 shrink-0 items-center justify-center rounded-md lg:hidden"
              aria-controls={drawerContentId}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            >
              <span className="flex h-5 w-6 flex-col justify-center gap-[7px]">
                <span
                  className={cn(
                    'block h-0.5 w-full rounded-full bg-brand-charcoal transition-transform duration-300 ease-out',
                    mobileOpen && 'translate-y-[9px] rotate-45',
                  )}
                />
                <span
                  className={cn(
                    'block h-0.5 w-full rounded-full bg-brand-charcoal transition-all duration-300 ease-out',
                    mobileOpen && 'scale-x-0 opacity-0',
                  )}
                />
                <span
                  className={cn(
                    'block h-0.5 w-full rounded-full bg-brand-charcoal transition-transform duration-300 ease-out',
                    mobileOpen && '-translate-y-[9px] -rotate-45',
                  )}
                />
              </span>
            </button>
          </DrawerTrigger>
        </div>
      </header>

      <DrawerContent
        id={drawerContentId}
        className={cn(
          'bg-brand-white lg:hidden',
          'flex h-dvh max-h-dvh flex-col shadow-xl',
        )}
      >
        <DrawerHeader className="flex flex-row items-start justify-between gap-4 border-b border-border">
          <DrawerClose asChild>
            <button
              type="button"
              className="ml-auto flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-brand-charcoal ring-offset-background transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              aria-label="Close menu"
            >
              <span className="relative block h-5 w-5">
                <span className="absolute left-1/2 top-1/2 block h-0.5 w-5 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-full bg-current" />
                <span className="absolute left-1/2 top-1/2 block h-0.5 w-5 -translate-x-1/2 -translate-y-1/2 -rotate-45 rounded-full bg-current" />
              </span>
            </button>
          </DrawerClose>
        </DrawerHeader>
        <div className="no-scrollbar flex min-h-0 flex-1 flex-col overflow-y-auto px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-6">
          <div className="flex flex-col items-center">
            <NavLinksRow
              className="flex w-full flex-col items-center gap-6"
              onNavigate={closeMobile}
            />
            <a
              href="#"
              className={`${signUpButtonClass} mt-6 w-fit`}
              onClick={closeMobile}
            >
              Sign Up
            </a>
            <LanguageSelector
              className="mt-6 flex w-full justify-center"
              alignMenu="center"
              onPick={closeMobile}
            />
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  )
}
