import { Link } from 'react-router-dom'

type BrandProps = {
  light?: boolean
  className?: string
}

export default function Brand({ light = false, className = '' }: BrandProps) {
  const classes = ['brand', light && 'brand-light', className].filter(Boolean).join(' ')

  return (
    <Link className={classes} to="/" aria-label="Brasa & Pão, início">
      <span className="brand-mark" aria-hidden="true">B</span>
      <span>BRASA <span className="brand-amp">&</span> PÃO</span>
    </Link>
  )
}
