type MaterialIconProps = {
  name: string
  className?: string
  /** Ícones preenchidos (ex.: estrelas) */
  filled?: boolean
  /** Texto acessível; omitir quando decorativo */
  label?: string
}

export function MaterialIcon({
  name,
  className = '',
  filled = false,
  label,
}: MaterialIconProps) {
  const base = filled ? 'material-symbols-filled' : 'material-symbols-outlined'
  return (
    <span
      className={`${base} ${className}`.trim()}
      aria-hidden={label ? undefined : true}
      role={label ? 'img' : undefined}
      aria-label={label}
    >
      {name}
    </span>
  )
}
