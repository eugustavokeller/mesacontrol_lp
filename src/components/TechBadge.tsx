type TechBadgeProps = {
  label: string
  description?: string
}

export function TechBadge({ label, description }: TechBadgeProps) {
  return (
    <li className="group rounded-xl border border-outline-variant/15 bg-surface-container-high px-4 py-3 transition-all hover:border-primary/25">
      <div className="flex items-center justify-between gap-3">
        <span className="font-headline text-sm font-semibold tracking-tight text-on-surface">
          {label}
        </span>
        <span
          className="h-2 w-2 rounded-full bg-primary/60 opacity-60 transition-opacity group-hover:opacity-100"
          aria-hidden
        />
      </div>
      {description ? (
        <p className="mt-2 text-xs leading-relaxed text-on-surface-variant">{description}</p>
      ) : null}
    </li>
  )
}

