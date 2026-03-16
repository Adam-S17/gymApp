import { useEffect, useState } from 'react'
import './App.css'

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000'

function App() {
  const [user, setUser] = useState(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [workouts, setWorkouts] = useState([])
  const [calendar, setCalendar] = useState([])

  useEffect(() => {
    fetch(`${API}/api/dashboard`)
      .then((res) => res.json())
      .then((data) => {
        setWorkouts(data.workouts || [])
      })
      .catch(() => {})

    fetch(`${API}/api/calendar`)
      .then((res) => res.json())
      .then((data) => setCalendar(data || []))
      .catch(() => {})
  }, [])

  const login = async () => {
    const res = await fetch(`${API}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })
    if (res.ok) {
      const data = await res.json()
      setUser(data.user)
    } else {
      alert('Login failed')
    }
  }

  const register = async () => {
    const res = await fetch(`${API}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, name }),
    })
    if (res.ok) {
      const data = await res.json()
      setUser(data.user)
    } else {
      const body = await res.json()
      alert(body.message || 'Register failed')
    }
  }

  return (
    <main className="app-shell">
      <header className="header">
        <div>
          <p className="eyebrow">GymFit</p>
          <h1>Health + Fitness Hub</h1>
          <p>Track workouts, get recommendations, and join challenges.</p>
        </div>
        <div className="pill">Responsive Web + Native Mobile</div>
      </header>

      {!user ? (
        <section className="card auth-card">
          <h2>Sign In / Register</h2>
          <div className="grid">
            <label>
              Name
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
            </label>
            <label>
              Email
              <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
            </label>
            <label>
              Password
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••" />
            </label>
          </div>
          <div className="actions">
            <button onClick={login}>Login</button>
            <button onClick={register}>Register</button>
          </div>
        </section>
      ) : (
        <section className="card">
          <h2>Welcome, {user.name}</h2>
          <p>Keep going! Your fitness journey is on track.</p>
        </section>
      )}

      <section className="grid two-col">
        <article className="card">
          <h3>Recent Workouts</h3>
          {workouts.length ? (
            <ul>
              {workouts.map((w) => (
                <li key={w.id}>{w.type} - {w.duration} min ({new Date(w.date).toLocaleDateString()})</li>
              ))}
            </ul>
          ) : (
            <p>No workouts yet. Add your first workout.</p>
          )}
        </article>

        <article className="card">
          <h3>Calendar Preview</h3>
          {calendar.length ? (
            <ul>
              {calendar.map((item, idx) => (
                <li key={idx}>{new Date(item.date).toLocaleDateString()}: {item.title}</li>
              ))}
            </ul>
          ) : (
            <p>Schedule workouts to populate your calendar.</p>
          )}
        </article>
      </section>

      <section className="card">
        <h3>Recommendations</h3>
        <ul>
          <li>✅ Stay hydrated and log your weekly goals</li>
          <li>✅ Add one extra strength session this week</li>
          <li>✅ Try a 10-minute meditation after workouts</li>
        </ul>
      </section>
    </main>
  )
}

export default App
