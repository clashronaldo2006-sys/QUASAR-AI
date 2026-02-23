import { useEffect, useState } from 'react'
import IncidentList from '../components/IncidentList'
import LiveFeed from '../components/LiveFeed'
import RiskMeter from '../components/RiskMeter'
import { connectSocket } from '../api/websocket'
import Navbar from '../components/Navbar'

const Dashboard = () => {
  const [risk, setRisk] = useState(25)
  const [incidents, setIncidents] = useState([])

  useEffect(() => {
    const socket = connectSocket((payload) => {
      if (typeof payload.risk === 'number') {
        setRisk(payload.risk)
      }

      if (payload.incident) {
        setIncidents((current) => [payload.incident, ...current].slice(0, 20))
      }
    })

    return () => {
      socket.close()
    }
  }, [])

  return (
    <>
      <Navbar />
      <main className="mx-auto grid max-w-6xl gap-6 p-4 md:grid-cols-2">
        <div className="space-y-6">
          <RiskMeter value={risk} />
          <IncidentList incidents={incidents} />
        </div>
        <LiveFeed />
      </main>
    </>
  )
}

export default Dashboard
