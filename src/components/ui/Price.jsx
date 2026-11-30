export default function Price({ value }) {
  if (value == null) return <p className="text-lg font-bold text-ink">Price on request</p>
  return (
    <p className="text-2xl font-extrabold text-ink">
      ₹{value.toLocaleString('en-IN')}<span className="text-xs font-normal text-slate-500"> /person</span>
    </p>
  )
}
