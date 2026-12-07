
import { useEffect, useState } from 'react'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

function App() {
  const [team, setTeam] = useState([])
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [loading, setLoading] = useState(true)


useEffect(() => {
  const fetchTeam = () => {
    fetch(`${API_URL}/api/team`)
      .then((response) => {
        if (!response.ok) throw new Error('Failed to load team data')
        return response.json()
      })
      .then((data) => {
        setTeam(data)
        setLoading(false)
      })
      .catch((error) => {
        console.error('Error fetching team:', error)
        setLoading(false)
      })
  }

  fetchTeam()

  const interval = setInterval(fetchTeam, 5000)

  return () => clearInterval(interval)
}, [])



const updateStatus = async (id, status) => {
  try {
    const response = await fetch(`${API_URL}/api/team/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ status })
    })

    if (!response.ok) {
      throw new Error('Failed to update availability')
    }

    const updatedMember = await response.json()

    setTeam((members) =>
      members.map((member) =>
        member.id === id ? updatedMember : member
      )
    )
  } catch (error) {
    console.error('Error updating status:', error)
    alert('Could not update availability. Please try again.')
  }
}

  const filteredTeam = team.filter((member) => {
    const matchesSearch =
      member.name.toLowerCase().includes(search.toLowerCase()) ||
      member.role.toLowerCase().includes(search.toLowerCase())

    const matchesFilter =
      filter === 'All' || member.status === filter

    return matchesSearch && matchesFilter
  })

  const available = team.filter((m) => m.status === 'Available').length
  const busy = team.filter((m) => m.status === 'Busy').length
  const away = team.filter((m) => m.status === 'Away').length

  return (
    <main className="dashboard">
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon">✦</div>
          <div>
            <h2>TeamSync</h2>
            <p>Availability Tracker</p>
          </div>
        </div>
        <span className="live-label">
          <span className="live-dot"></span> Team Overview
        </span>
      </header>

      <section className="welcome">
        <p className="eyebrow">WORKSPACE / TEAM</p>
        <h1>Team Availability</h1>
        <p>Know who's around, who's busy, and who's away.</p>
      </section>

      <section className="stats">
        <div className="stat-card">
          <span>Total Members</span>
          <h2>{team.length}</h2>
          <p>Registered team members</p>
        </div>

        <div className="stat-card available-card">
          <span>Available</span>
          <h2>{available}</h2>
          <p>Ready to collaborate</p>
        </div>

        <div className="stat-card busy-card">
          <span>Busy</span>
          <h2>{busy}</h2>
          <p>Currently occupied</p>
        </div>

        <div className="stat-card away-card">
          <span>Away</span>
          <h2>{away}</h2>
          <p>Currently away</p>
        </div>
      </section>

      <section className="team-section">
        <div className="section-heading">
          <div>
            <h2>Your Team</h2>
            <p>Manage your team's availability</p>
          </div>
          <span className="member-count">{filteredTeam.length} Members</span>
        </div>

        <div className="toolbar">
          <input
            type="text"
            placeholder="Search by name or role..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Available">Available</option>
            <option value="Busy">Busy</option>
            <option value="Away">Away</option>
          </select>
        </div>

        {loading ? (
          <p className="message">Loading team members...</p>
        ) : filteredTeam.length === 0 ? (
          <p className="message">No team members found.</p>
        ) : (
          <div className="team-grid">
            {filteredTeam.map((member) => (
              <article className="member-card" key={member.id}>
                <div className="member-top">
                  <div className="avatar">
                    {member.name.charAt(0).toUpperCase()}
                  </div>
                  <span className={`status ${member.status.toLowerCase()}`}>
                    {member.status}
                  </span>
                </div>

                <h3>{member.name}</h3>
                <p className="role">{member.role}</p>

                <div className="timezone">
                  <span>◷</span> {member.timezone}
                </div>

                <label>Update availability</label>
                <select
                  value={member.status}
                  onChange={(e) =>
                    updateStatus(member.id, e.target.value)
                  }
                  className="status-select"
                >
                  <option value="Available">Available</option>
                  <option value="Busy">Busy</option>
                  <option value="Away">Away</option>
                </select>
              </article>
            ))}
          </div>
        )}
      </section>

      <footer>
        <p>TeamSync © 2026 · Stay connected, work together.</p>
      </footer>
    </main>
  )
}

export default App
