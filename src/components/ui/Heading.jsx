export default function Heading({ title, text, className = '' }) {
  return (
    <div className={`mb-12 max-w-2xl ${className}`}>
      <h2>{title}</h2>
      {text && <p className="mt-4">{text}</p>}
    </div>
  )
}
