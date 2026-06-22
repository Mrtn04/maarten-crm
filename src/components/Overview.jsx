import React from 'react'

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '32px',
  },
  header: {
    borderBottom: '1px solid var(--border)',
    paddingBottom: '20px',
  },
  title: {
    fontFamily: 'var(--mono)',
    fontSize: '11px',
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    color: 'var(--text-muted)',
    marginBottom: '8px',
  },
  headline: {
    fontSize: '22px',
    fontWeight: '300',
    color: 'var(--text)',
    letterSpacing: '-0.02em',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
    gap: '1px',
    background: 'var(--border)',
    border: '1px solid var(--border)',
    borderRadius: '4px',
    overflow: 'hidden',
  },
  stat: {
    background: 'var(--bg-panel)',
    padding: '20px 24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  statNum: {
    fontFamily: 'var(--mono)',
    fontSize: '32px',
    fontWeight: '500',
    color: 'var(--text)',
    lineHeight: 1,
  },
  statLabel: {
    fontFamily: 'var(--mono)',
    fontSize: '10px',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    color: 'var(--text-muted)',
  },
  accentStat: {
    background: 'var(--accent-bg)',
  },
  accentNum: {
    color: 'var(--accent)',
  },
  section: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  sectionTitle: {
    fontFamily: 'var(--mono)',
    fontSize: '10px',
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    color: 'var(--text-muted)',
  },
  leadList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1px',
  },
  leadRow: {
    display: 'grid',
    gridTemplateColumns: '1fr 160px 100px',
    alignItems: 'center',
    padding: '10px 16px',
    background: 'var(--bg-panel)',
    gap: '16px',
    borderRadius: '2px',
  },
  leadName: {
    fontSize: '13px',
    fontWeight: '500',
    color: 'var(--text)',
  },
  leadCompany: {
    fontSize: '12px',
    color: 'var(--text-muted)',
  },
  leadStatus: {
    fontFamily: 'var(--mono)',
    fontSize: '10px',
    letterSpacing: '0.06em',
    padding: '3px 8px',
    borderRadius: '2px',
    textAlign: 'center',
    justifySelf: 'start',
  },
  empty: {
    color: 'var(--text-dim)',
    fontFamily: 'var(--mono)',
    fontSize: '12px',
    padding: '20px 0',
  },
  bookingRow: {
    display: 'grid',
    gridTemplateColumns: '120px 1fr 100px',
    alignItems: 'center',
    padding: '10px 16px',
    background: 'var(--bg-panel)',
    gap: '16px',
    borderRadius: '2px',
  },
  date: {
    fontFamily: 'var(--mono)',
    fontSize: '11px',
    color: 'var(--accent)',
  },
}

function statusStyle(status) {
  const s = (status || '').toLowerCase()
  if (s.includes('active') || s.includes('talking') || s.includes('in progress')) {
    return { ...styles.leadStatus, background: 'var(--green-bg)', color: 'var(--green-text)' }
  }
  if (s.includes('warm') || s.includes('pending') || s.includes('follow')) {
    return { ...styles.leadStatus, background: 'var(--accent-bg)', color: 'var(--accent)' }
  }
  if (s.includes('confirmed')) {
    return { ...styles.leadStatus, background: 'var(--green-bg)', color: 'var(--green-text)' }
  }
  if (s.includes('tentative') || s.includes('hold')) {
    return { ...styles.leadStatus, background: '#1a1500', color: '#c4a43a' }
  }
  return { ...styles.leadStatus, background: 'var(--bg)', color: 'var(--text-muted)' }
}

export default function Overview({ allData }) {
  const warm = allData.warmleads || []
  const newLeads = allData.newleads || []
  const targets = allData.targets || []
  const freelance = allData.freelancejobs || []
  const contract = allData.contractjobs || []
  const bookings = allData.bookings || []

  const totalLeads = warm.length + newLeads.length
  const openRoles = freelance.length + contract.length

  const upcoming = bookings
    .filter(b => b.date)
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 3)

  const activeWarm = warm.slice(0, 4)

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.title}>Brand Director / Amsterdam</div>
        <div style={styles.headline}>Job Search Overview</div>
      </div>

      <div style={styles.statsGrid}>
        <div style={{ ...styles.stat, ...styles.accentStat }}>
          <div style={{ ...styles.statNum, ...styles.accentNum }}>{warm.length}</div>
          <div style={styles.statLabel}>Warm Leads</div>
        </div>
        <div style={styles.stat}>
          <div style={styles.statNum}>{newLeads.length}</div>
          <div style={styles.statLabel}>New Leads</div>
        </div>
        <div style={styles.stat}>
          <div style={styles.statNum}>{targets.length}</div>
          <div style={styles.statLabel}>Target Co.</div>
        </div>
        <div style={styles.stat}>
          <div style={styles.statNum}>{openRoles}</div>
          <div style={styles.statLabel}>Open Roles</div>
        </div>
        <div style={styles.stat}>
          <div style={styles.statNum}>{bookings.length}</div>
          <div style={styles.statLabel}>Bookings</div>
        </div>
        <div style={styles.stat}>
          <div style={styles.statNum}>{totalLeads}</div>
          <div style={styles.statLabel}>Total in Pipeline</div>
        </div>
      </div>

      <div style={styles.section}>
        <div style={styles.sectionTitle}>Active Conversations</div>
        <div style={styles.leadList}>
          {activeWarm.length === 0 && (
            <div style={styles.empty}>No warm leads yet. Add people you're talking to.</div>
          )}
          {activeWarm.map((lead, i) => (
            <div key={i} style={styles.leadRow}>
              <div>
                <div style={styles.leadName}>{lead.name || 'Unnamed'}</div>
                <div style={styles.leadCompany}>{lead.company || ''}</div>
              </div>
              <div style={styles.leadCompany}>{lead.role || ''}</div>
              <div style={statusStyle(lead.status)}>{lead.status || 'Active'}</div>
            </div>
          ))}
          {warm.length > 4 && (
            <div style={{ ...styles.leadCompany, padding: '8px 16px', color: 'var(--text-dim)', fontFamily: 'var(--mono)', fontSize: '11px' }}>
              +{warm.length - 4} more in Warm Leads
            </div>
          )}
        </div>
      </div>

      <div style={styles.section}>
        <div style={styles.sectionTitle}>Upcoming Bookings</div>
        <div style={styles.leadList}>
          {upcoming.length === 0 && (
            <div style={styles.empty}>Nothing booked yet.</div>
          )}
          {upcoming.map((b, i) => (
            <div key={i} style={styles.bookingRow}>
              <div style={styles.date}>{b.date}</div>
              <div>
                <div style={styles.leadName}>{b.client || 'Unknown'}</div>
                <div style={styles.leadCompany}>{b.notes || ''}</div>
              </div>
              <div style={statusStyle(b.status)}>{b.status || ''}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
