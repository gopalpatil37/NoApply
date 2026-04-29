export default function Avatar({ initials, colorClass, size = 'md', rounded = 'xl' }) {
  const sizes = {
    sm: 'w-9 h-9 text-sm',
    md: 'w-12 h-12 text-base',
    lg: 'w-16 h-16 text-2xl',
    xl: 'w-20 h-20 text-3xl',
  }
  const radii = {
    full: 'rounded-full',
    xl: 'rounded-xl',
    '2xl': 'rounded-2xl',
  }
  return (
    <div className={`${sizes[size]} ${radii[rounded]} ${colorClass} flex items-center justify-center font-display font-bold flex-shrink-0`}>
      {initials}
    </div>
  )
}
