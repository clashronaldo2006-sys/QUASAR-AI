import { useEffect, useRef, useState } from 'react'

const LiveFeed = () => {
  const videoRef = useRef(null)
  const [error, setError] = useState('')

  useEffect(() => {
    let stream

    const startStream = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false })
        if (videoRef.current) {
          videoRef.current.srcObject = stream
        }
      } catch (err) {
        setError('Unable to access camera feed.')
      }
    }

    startStream()

    return () => {
      stream?.getTracks().forEach((track) => track.stop())
    }
  }, [])

  return (
    <div className="rounded-xl bg-slate-900 p-4 shadow-lg">
      <h2 className="mb-4 text-lg font-semibold">Live Feed</h2>
      {error ? (
        <p className="text-sm text-rose-400">{error}</p>
      ) : (
        <video ref={videoRef} autoPlay muted playsInline className="h-64 w-full rounded-lg bg-slate-800 object-cover" />
      )}
    </div>
  )
}

export default LiveFeed
