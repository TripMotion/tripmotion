// Golden Triangle drawn as a route. Distances are approximate road km.
const stops = { Delhi: [205, 55], Agra: [300, 235], Jaipur: [60, 215] }
const legs = [
  ['Delhi', 'Agra', '230 km', [318, 135]],
  ['Agra', 'Jaipur', '240 km', [180, 270]],
  ['Jaipur', 'Delhi', '280 km', [75, 120]],
]
const curve = (a, b) => {
  const [x1, y1] = stops[a], [x2, y2] = stops[b]
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2
  return `M${x1} ${y1} Q${mx + (y2 - y1) * 0.12} ${my - (x2 - x1) * 0.12} ${x2} ${y2}`
}

export default function RouteMap() {
  return (
    <figure className="rounded-t-[10rem] rounded-b-2xl bg-mist p-8 pt-14 text-ink shadow-2xl">
      <svg viewBox="0 0 360 310" role="img" aria-label="Golden Triangle route: Delhi to Agra 230 km, Agra to Jaipur 240 km, Jaipur to Delhi 280 km" className="w-full">
        {legs.map(([a, b]) => (
          <path key={a + b} d={curve(a, b)} pathLength="1" className="route-line" fill="none" stroke="#26336f" strokeWidth="3" strokeLinecap="round" strokeDasharray="1" />
        ))}
        {legs.map(([a, b, km, [x, y]]) => (
          <text key={km} x={x} y={y} textAnchor="middle" fontSize="13" fill="#475569">{km}</text>
        ))}
        {Object.entries(stops).map(([name, [x, y]], i) => (
          <g key={name} className="route-stop" style={{ animationDelay: `${0.4 + i * 0.7}s` }}>
            <circle cx={x} cy={y} r="11" fill="#f5a524" stroke="#0f1535" strokeWidth="3" />
            <text x={x} y={y + (name === 'Delhi' ? -22 : 32)} textAnchor="middle" fontSize="19" fontFamily="'Young Serif', serif" fill="#0f1535">{name}</text>
          </g>
        ))}
      </svg>
      <figcaption className="mt-2 text-center text-sm text-slate-600">The Golden Triangle: three cities, about 750 km by private car.</figcaption>
    </figure>
  )
}
