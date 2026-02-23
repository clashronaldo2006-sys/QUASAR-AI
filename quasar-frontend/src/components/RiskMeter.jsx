import { PolarAngleAxis, RadialBar, RadialBarChart, ResponsiveContainer } from 'recharts'

const RiskMeter = ({ value = 0 }) => {
  const normalized = Math.max(0, Math.min(100, value))
  const data = [{ name: 'risk', value: normalized, fill: normalized > 70 ? '#ef4444' : normalized > 40 ? '#f59e0b' : '#22c55e' }]

  return (
    <div className="rounded-xl bg-slate-900 p-4 shadow-lg">
      <h2 className="mb-4 text-lg font-semibold">Risk Meter</h2>
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart innerRadius="65%" outerRadius="100%" data={data} startAngle={180} endAngle={0}>
            <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
            <RadialBar background clockWise dataKey="value" cornerRadius={10} />
          </RadialBarChart>
        </ResponsiveContainer>
      </div>
      <p className="text-center text-2xl font-bold">{normalized}%</p>
    </div>
  )
}

export default RiskMeter
