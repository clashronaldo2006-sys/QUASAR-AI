import Navbar from '../components/Navbar'

const Monitoring = () => {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl p-4">
        <section className="rounded-xl bg-slate-900 p-6 shadow-lg">
          <h1 className="text-2xl font-semibold">Monitoring</h1>
          <p className="mt-2 text-slate-300">Use this page for expanded camera, sensor, and analytics views.</p>
        </section>
      </main>
    </>
  )
}

export default Monitoring
