export default function Logo({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2 font-display text-2xl ${className}`}>
      <svg width="20" height="24" viewBox="0 0 20 24" aria-hidden="true">
        <path d="M2 24V11C2 5 6 1 10 0c4 1 8 5 8 11v13z" fill="#f5a524" />
        <path d="M6 24v-9c0-3 2-5 4-6 2 1 4 3 4 6v9z" fill="currentColor" opacity=".9" />
      </svg>
      TripMotion
    </span>
  )
}
