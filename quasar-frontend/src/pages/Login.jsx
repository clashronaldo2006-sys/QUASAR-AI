import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Login = () => {
  const [jwt, setJwt] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!jwt.trim()) return
    login(jwt.trim())
    navigate('/dashboard')
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <form className="w-full max-w-md rounded-xl bg-slate-900 p-6 shadow-lg" onSubmit={handleSubmit}>
        <h1 className="mb-4 text-2xl font-bold">Sign in</h1>
        <label htmlFor="jwt" className="mb-2 block text-sm text-slate-300">
          JWT Token
        </label>
        <textarea
          id="jwt"
          value={jwt}
          onChange={(e) => setJwt(e.target.value)}
          className="mb-4 h-28 w-full rounded border border-slate-700 bg-slate-800 p-2"
          placeholder="Paste JWT"
        />
        <button type="submit" className="w-full rounded bg-cyan-500 px-4 py-2 font-semibold text-slate-900">
          Continue
        </button>
      </form>
    </main>
  )
}

export default Login
