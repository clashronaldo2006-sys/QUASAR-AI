const IncidentList = ({ incidents = [] }) => {
  const sorted = [...incidents].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))

  return (
    <div className="rounded-xl bg-slate-900 p-4 shadow-lg">
      <h2 className="mb-4 text-lg font-semibold">Incidents</h2>
      <ul className="space-y-3">
        {sorted.length === 0 && <li className="text-sm text-slate-400">No incidents detected.</li>}
        {sorted.map((incident) => (
          <li key={incident.id} className="rounded-lg border border-slate-700 p-3">
            <p className="font-medium">{incident.title}</p>
            <p className="text-sm text-slate-400">{incident.description}</p>
            <p className="mt-1 text-xs text-slate-500">{new Date(incident.timestamp).toLocaleString()}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default IncidentList
