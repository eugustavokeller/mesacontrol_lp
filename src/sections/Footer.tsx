import { footerColumns } from '../data/landing'

export function Footer() {
  return (
    <footer className="w-full border-t border-outline-variant/20 bg-background">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-8 py-20 md:grid-cols-4 lg:grid-cols-6">
        <div className="col-span-2">
          <div className="mb-4 font-headline text-lg font-black text-on-surface">OBSIDIAN POS</div>
          <p className="max-w-xs font-body text-sm leading-relaxed text-on-surface-variant">
            © {new Date().getFullYear()} Obsidian Engine. All rights reserved. Industrial reliability
            for high-end hospitality.
          </p>
        </div>
        {footerColumns.map((col) => (
          <div key={col.title}>
            <h2 className="mb-6 text-xs font-bold uppercase tracking-widest text-on-surface">
              {col.title}
            </h2>
            <ul className="space-y-4 font-body text-sm">
              {col.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-on-surface-variant transition-colors duration-200 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  )
}
