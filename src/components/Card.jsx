export default function Card({ children, className = '', hover = true, ...props }) {
  const baseStyles = 'bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden transition-all duration-300'
  const hoverStyles = hover ? 'hover:shadow-lg hover:-translate-y-1' : ''
  const classes = `${baseStyles} ${hoverStyles} ${className}`
  
  return (
    <div className={classes} {...props}>
      {children}
    </div>
  )
}
