import { MaterialIcon } from './MaterialIcon'

type StarRatingProps = {
  count?: number
  className?: string
}

export function StarRating({ count = 5, className = '' }: StarRatingProps) {
  return (
    <div className={`flex text-primary ${className}`.trim()} aria-label={`${count} de 5 estrelas`}>
      {Array.from({ length: count }, (_, i) => (
        <MaterialIcon key={i} name="star" filled className="text-[22px]" />
      ))}
    </div>
  )
}
