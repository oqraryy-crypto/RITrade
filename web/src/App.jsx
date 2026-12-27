import { useState } from 'react'
import { supabase } from './supabaseClient'

function App() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSignUp(event) {
    event.preventDefault()

    const cleanEmail = email.trim().toLowerCase()
    const emailPattern = /^1ms\d{2}[a-z]{2}\d{3}@msrit\.edu$/i

    if (!emailPattern.test(cleanEmail)) {
      setMessage('Incorrect email format. Enter your MSRIT college email address.')
      return
    }

    setMessage('')
    setLoading(true)

    try {
      const { error } = await supabase.auth.signUp({
        email: cleanEmail,
        password,
        options: {
          emailRedirectTo: window.location.origin,
        },
      })

      if (error) {
        setMessage(error.message)
      } else {
        setMessage(`Check ${cleanEmail} for the verification email.`)
      }
    } catch {
      setMessage('Could not connect to Supabase. Check your settings and try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main
      style={{
        maxWidth: 420,
        margin: '64px auto',
        padding: 24,
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <h1>RITrade</h1>
      <h2>Create your student account</h2>

      <form onSubmit={handleSignUp}>
        <label htmlFor="email">College email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
          style={{
            display: 'block',
            boxSizing: 'border-box',
            width: '100%',
            margin: '8px 0 16px',
            padding: 10,
          }}
        />

        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          minLength={8}
          required
          style={{
            display: 'block',
            boxSizing: 'border-box',
            width: '100%',
            margin: '8px 0 16px',
            padding: 10,
          }}
        />

        <button type="submit" disabled={loading}>
          {loading ? 'Sending…' : 'Create account'}
        </button>
      </form>

      <p role="status">{message}</p>
    </main>
  )
}

export default App

