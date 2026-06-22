import React, { useState, useEffect } from 'react'
import { loadSection, saveSection } from './lib/supabase.js'
import Overview from './components/Overview.jsx'
import LeadSection from './components/LeadSection.jsx'

const TABS = [
  { key: 'overview', label: 'Overview', description: null },
  { key: 'warmleads', label: 'Warm Leads', description: "People you're actively talking to" },
  { key: 'newleads', label: 'New Leads', description: 'Found but not yet contacted' },
  { key: 'targets', label: 'Target Companies', description: 'Agencies, studios and brands on your radar' },
  { key: 'freelancejobs', label: 'Freelance Jobs', description: 'Open freelance roles' },
  { key: 'contractjobs', label: 'Contract Jobs', description: 'Open contract roles' },
  { key: 'bookings', label: 'Bookings', description: 'Confirmed work and tentative holds' },
]

const DATA_KEYS = ['warmleads', 'newleads', 'targets', 'freelancejobs', 'contractjobs', 'bookings']

const styles = {
  app: {
    display: 'grid',
    gridTemplateColumns: '200px 1fr',
    gridTemplateRows: '56px 1fr',
    height: '100vh',
    overflow: 'hidden',
  },
  header: {
    gridColumn: '1 / -1',
    display: 'flex',
    alignItems: 'center',
    padding: '0 24px',
    borderBottom: '1px solid var(--border)',
    gap: '16px',
  },
  logo: {
    fontFamily: 'var(--mono)',
    fontSize: '12px',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    color: 'var(--accent)',
    fontWeight: '500',
  },
  headerSep: {
    width: '1px',
    height: '16px',
    background: 'var(--border)',
  },
  headerSub: {
    fontFamily: 'var(--mono)',
    fontSize: '11px',
    color: 'var(--text-dim)',
    letterSpacing: '0.06em',
  },
  saveStatus: {
    marginLeft: 'auto',
    fontFamily: 'var(--mono)',
    fontSize: '10px',
    color: 'var(--text-dim)',
    letterSpacing: '0.06em',
  },
  sidebar: {
    borderRight: '1px solid var(--border)',
    padding: '16px 0',
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  sidebarGroup: {
    padding: '8px 16px 4px',
    fontFamily: 'var(--mono)',
    fontSize: '9px',
    letterSpacing: '0.14em',
    textTransform: 'uppercase',
    color: 'var(--text-dim)',
  },
  tab: {
    display: 'block',
    width: '100%',
    textAlign: 'left',
    padding: '8px 20px',
    fontFamily: 'var(--sans)',
    fontSize: '13px',
    color: 'var(--text-muted)',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    transition: 'color 0.12s, background 0.12s',
  },
  tabActive: {
    color: 'var(--text)',
    background: 'var(--bg-hover)',
    borderLeft: '2px solid var(--accent)',
    paddingLeft: '18px',
  },
  main: {
    overflowY: 'auto',
    padding: '32px 40px',
  },
  loading: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    fontFamily: 'var(--mono)',
    fontSize: '12px',
    color: 'var(--text-dim)',
    letterSpacing: '0.1em',
  },
  error: {
    padding: '24px',
    background: '#1c1010',
    border: '1px solid var(--red)',
    borderRadius: '4px',
    fontFamily: 'var(--mono)',
    fontSize: '12px',
    color: 'var(--red-text)',
    lineHeight: '1.8',
  },
}

export default function App() {
  const [activeTab, setActiveTab] = useState('overview')
  const [data, setData] = useState({})
  const [loading, setLoading] = useState(true)
  const [saveStatus, setSaveStatus] = useState('')
  const [dbError, setDbError] = useState(null)

  useEffect(() => {
    async function loadAll() {
      setLoading(true)
      setDbError(null)
      try {
        const results = await Promise.all(
          DATA_KEYS.map(async key => {
            const d = await loadSection(key)
            return [key, d]
          })
        )
        setData(Object.fromEntries(results))
      } catch (err) {
        setDbError(err.message)
      } finally {
        setLoading(false)
      }
    }
    loadAll()
  }, [])

  async function handleSave(key, items) {
    setData(d => ({ ...d, [key]: items }))
    setSaveStatus('saving')
    const ok = await saveSection(key, items)
    setSaveStatus(ok ? 'saved' : 'error')
    setTimeout(() => setSaveStatus(''), 2000)
  }

  const currentTab = TABS.find(t => t.key === activeTab)

  return (
    <div style={styles.app}>
      <div style={styles.header}>
        <div style={styles.logo}>Maarten</div>
        <div style={styles.headerSep} />
        <div style={styles.headerSub}>Brand Director / Job Search CRM</div>
        <div style={{ ...styles.saveStatus, ...(saveStatus === 'saving' ? { color: 'var(--accent)' } : {}) }}>
          {saveStatus === 'saving' && 'Saving...'}
          {saveStatus === 'saved' && 'Saved'}
          {saveStatus === 'error' && 'Save failed'}
        </div>
      </div>

      <div style={styles.sidebar}>
        <div style={styles.sidebarGroup}>Workspace</div>
        {TABS.map(tab => (
          <button
            key={tab.key}
            style={{ ...styles.tab, ...(activeTab === tab.key ? styles.tabActive : {}) }}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div style={styles.main}>
        {loading && <div style={styles.loading}>Loading...</div>}

        {!loading && dbError && (
          <div style={styles.error}>
            <div style={{ marginBottom: '8px', fontWeight: '500' }}>Database connection error</div>
            <div>{dbError}</div>
            <div style={{ marginTop: '12px', color: 'var(--text-muted)', fontSize: '11px' }}>
              Make sure your crm_data table exists in Supabase with columns: key (text, primary key) and data (jsonb).
            </div>
          </div>
        )}

        {!loading && !dbError && activeTab === 'overview' && (
          <Overview allData={data} />
        )}

        {!loading && !dbError && activeTab !== 'overview' && (
          <LeadSection
            key={activeTab}
            sectionKey={activeTab}
            title={currentTab?.label || activeTab}
            description={currentTab?.description}
            items={data[activeTab] || []}
            onSave={(items) => handleSave(activeTab, items)}
          />
        )}
      </div>
    </div>
  )
}
