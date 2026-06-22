import React, { useState } from 'react'
import { Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react'

const WARM_LEAD_FIELDS = [
  { key: 'name', label: 'Name', required: true, placeholder: 'Full name' },
  { key: 'company', label: 'Company', placeholder: 'Company or agency' },
  { key: 'role', label: 'Role', placeholder: 'Their title or position' },
  { key: 'email', label: 'Email', placeholder: 'email@example.com' },
  { key: 'linkedin', label: 'LinkedIn', placeholder: 'linkedin.com/in/...' },
  { key: 'stage', label: 'Stage', type: 'select', options: ['New', 'Contacted', 'Replied', 'Had Call', 'Proposal Sent', 'Won', 'Lost'] },
  { key: 'status', label: 'Status', type: 'select', options: ['New', 'Contacted', 'Talking', 'Warm', 'In Progress', 'Stalled', 'Closed'] },
  { key: 'notes', label: 'Notes', type: 'textarea', placeholder: 'Context, next steps, tone...' },
]

const LEAD_FIELDS = [
  { key: 'name', label: 'Name', required: true, placeholder: 'Full name' },
  { key: 'company', label: 'Company', placeholder: 'Company or agency' },
  { key: 'role', label: 'Role', placeholder: 'Their title or position' },
  { key: 'email', label: 'Email', placeholder: 'email@example.com' },
  { key: 'linkedin', label: 'LinkedIn', placeholder: 'linkedin.com/in/...' },
  { key: 'status', label: 'Status', type: 'select', options: ['New', 'Contacted', 'Talking', 'Warm', 'In Progress', 'Stalled', 'Closed'] },
  { key: 'notes', label: 'Notes', type: 'textarea', placeholder: 'Context, next steps, tone...' },
]

const TARGET_FIELDS = [
  { key: 'name', label: 'Company', required: true, placeholder: 'Agency or studio name' },
  { key: 'type', label: 'Type', placeholder: 'Agency / Studio / Brand / Consultancy' },
  { key: 'location', label: 'Location', placeholder: 'Amsterdam, London, Remote...' },
  { key: 'contact', label: 'Key Contact', placeholder: 'Name or LinkedIn' },
  { key: 'status', label: 'Status', type: 'select', options: ['On radar', 'Researching', 'Reached out', 'In talks', 'Pass'] },
  { key: 'why', label: 'Why this company', type: 'textarea', placeholder: 'What attracts you here...' },
  { key: 'notes', label: 'Notes', type: 'textarea', placeholder: 'Anything useful...' },
]

const JOB_FIELDS = [
  { key: 'title', label: 'Role', required: true, placeholder: 'e.g. Brand Director' },
  { key: 'company', label: 'Company', placeholder: 'Who posted it' },
  { key: 'location', label: 'Location', placeholder: 'Amsterdam / Remote / Hybrid' },
  { key: 'rate', label: 'Rate / Salary', placeholder: '800/day or 120k' },
  { key: 'source', label: 'Source', placeholder: 'LinkedIn / Recruiter / Referral' },
  { key: 'status', label: 'Status', type: 'select', options: ['Spotted', 'Applied', 'In Process', 'Rejected', 'Offer', 'Pass'] },
  { key: 'deadline', label: 'Deadline', placeholder: 'e.g. 30 June' },
  { key: 'notes', label: 'Notes', type: 'textarea', placeholder: 'Fit, concerns, next steps...' },
]

const BOOKING_FIELDS = [
  { key: 'client', label: 'Client', required: true, placeholder: 'Who you are working for' },
  { key: 'project', label: 'Project', placeholder: 'What the work is' },
  { key: 'date', label: 'Start Date', placeholder: 'e.g. 2025-09-01' },
  { key: 'end', label: 'End Date', placeholder: 'e.g. 2025-09-30' },
  { key: 'rate', label: 'Rate', placeholder: '800/day' },
  { key: 'status', label: 'Status', type: 'select', options: ['Tentative', 'Hold', 'Confirmed', 'Completed', 'Cancelled'] },
  { key: 'notes', label: 'Notes', type: 'textarea', placeholder: 'Anything to remember...' },
]

const fieldsByType = {
  warmleads: WARM_LEAD_FIELDS,
  newleads: LEAD_FIELDS,
  targets: TARGET_FIELDS,
  freelancejobs: JOB_FIELDS,
  contractjobs: JOB_FIELDS,
  bookings: BOOKING_FIELDS,
}

function statusStyle(status) {
  const s = (status || '').toLowerCase()
  if (['talking', 'warm', 'in progress', 'in talks', 'confirmed', 'offer', 'won', 'had call', 'replied'].some(k => s.includes(k))) {
    return { background: 'var(--green-bg)', color: 'var(--green-text)' }
  }
  if (['contacted', 'applied', 'reached out', 'hold', 'proposal sent'].some(k => s.includes(k))) {
    return { background: 'var(--accent-bg)', color: 'var(--accent)' }
  }
  if (['rejected', 'pass', 'stalled', 'cancelled', 'lost'].some(k => s.includes(k))) {
    return { background: '#1c1010', color: 'var(--red-text)' }
  }
  return { background: 'var(--bg)', color: 'var(--text-muted)' }
}

function stageStyle(stage) {
  const s = (stage || '').toLowerCase()
  if (s === 'won') return { background: 'var(--green-bg)', color: 'var(--green-text)' }
  if (s === 'lost') return { background: '#1c1010', color: 'var(--red-text)' }
  if (['had call', 'proposal sent'].some(k => s.includes(k))) return { background: 'var(--accent-bg)', color: 'var(--accent)' }
  return { background: 'var(--bg)', color: 'var(--text-muted)' }
}

function getDisplayName(item, sectionKey) {
  if (sectionKey === 'bookings') return item.client || 'Unnamed'
  if (sectionKey === 'targets') return item.name || 'Unnamed'
  if (sectionKey === 'freelancejobs' || sectionKey === 'contractjobs') return item.title || 'Unnamed'
  return item.name || 'Unnamed'
}

function getDisplaySub(item, sectionKey) {
  if (sectionKey === 'bookings') return item.date ? `${item.date}${item.end ? ' -> ' + item.end : ''}` : ''
  if (sectionKey === 'targets') return item.type || ''
  if (sectionKey === 'freelancejobs' || sectionKey === 'contractjobs') return item.company || ''
  return item.company || ''
}

const styles = {
  container: { display: 'flex', flexDirection: 'column', gap: '24px' },
  topBar: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)', paddingBottom: '16px' },
  sectionMeta: { display: 'flex', flexDirection: 'column', gap: '4px' },
  sectionLabel: { fontFamily: 'var(--mono)', fontSize: '10px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-muted)' },
  count: { fontFamily: 'var(--mono)', fontSize: '11px', color: 'var(--text-dim)' },
  addBtn: {
    display: 'flex', alignItems: 'center', gap: '6px',
    padding: '8px 14px', border: '1px solid var(--border)', borderRadius: '3px',
    background: 'transparent', color: 'var(--text-muted)', fontSize: '12px',
    fontFamily: 'var(--mono)', letterSpacing: '0.06em', transition: 'all 0.15s',
    cursor: 'pointer',
  },
  form: {
    background: 'var(--bg-panel)', border: '1px solid var(--border)',
    borderRadius: '4px', padding: '24px', display: 'flex',
    flexDirection: 'column', gap: '16px',
  },
  formTitle: { fontFamily: 'var(--mono)', fontSize: '10px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '4px' },
  formGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' },
  formGroup: { display: 'flex', flexDirection: 'column', gap: '6px' },
  formLabel: { fontFamily: 'var(--mono)', fontSize: '10px', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)' },
  formActions: { display: 'flex', gap: '8px', justifyContent: 'flex-end', paddingTop: '8px', borderTop: '1px solid var(--border)' },
  saveBtn: {
    padding: '8px 20px', background: 'var(--accent)', color: '#111',
    border: 'none', borderRadius: '3px', fontFamily: 'var(--mono)',
    fontSize: '11px', letterSpacing: '0.08em', fontWeight: '500',
    cursor: 'pointer',
  },
  cancelBtn: {
    padding: '8px 16px', background: 'transparent', color: 'var(--text-muted)',
    border: '1px solid var(--border)', borderRadius: '3px', fontFamily: 'var(--mono)',
    fontSize: '11px', cursor: 'pointer',
  },
  list: { display: 'flex', flexDirection: 'column', gap: '1px' },
  row: {
    display: 'grid', alignItems: 'start',
    padding: '12px 16px', background: 'var(--bg-panel)',
    borderRadius: '2px', cursor: 'pointer',
    transition: 'background 0.1s', gap: '12px',
  },
  rowMain: { display: 'flex', flexDirection: 'column', gap: '2px' },
  rowName: { fontSize: '13px', fontWeight: '500', color: 'var(--text)' },
  rowSub: { fontSize: '12px', color: 'var(--text-muted)' },
  badge: {
    fontFamily: 'var(--mono)', fontSize: '10px', letterSpacing: '0.06em',
    padding: '3px 8px', borderRadius: '2px', whiteSpace: 'nowrap',
    justifySelf: 'start', alignSelf: 'start', marginTop: '2px',
  },
  badges: { display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '2px' },
  rowExpanded: { background: 'var(--bg-hover)' },
  actions: { display: 'flex', gap: '8px', alignItems: 'center', justifySelf: 'end', alignSelf: 'center' },
  deleteBtn: {
    padding: '4px 8px', background: 'transparent', color: 'var(--text-dim)',
    border: 'none', cursor: 'pointer', borderRadius: '2px',
    display: 'flex', alignItems: 'center', transition: 'color 0.15s',
  },
  empty: { color: 'var(--text-dim)', fontFamily: 'var(--mono)', fontSize: '12px', padding: '24px 0', textAlign: 'center' },
  fullWidth: { gridColumn: '1 / -1' },
}

function AddForm({ fields, onSave, onCancel }) {
  const [values, setValues] = useState({})

  function set(key, val) {
    setValues(v => ({ ...v, [key]: val }))
  }

  function handleSave() {
    const required = fields.find(f => f.required)
    if (required && !values[required.key]?.trim()) return
    onSave(values)
  }

  return (
    <div style={styles.form}>
      <div style={styles.formTitle}>New Entry</div>
      <div style={styles.formGrid}>
        {fields.map(f => (
          <div key={f.key} style={{ ...styles.formGroup, ...(f.type === 'textarea' ? styles.fullWidth : {}) }}>
            <label style={styles.formLabel}>{f.label}{f.required ? ' *' : ''}</label>
            {f.type === 'select' ? (
              <select value={values[f.key] || ''} onChange={e => set(f.key, e.target.value)}>
                <option value="">Select...</option>
                {f.options.map(o => <option key={o} value={o}>{o}</option>)}
              </select>
            ) : f.type === 'textarea' ? (
              <textarea
                placeholder={f.placeholder || ''}
                value={values[f.key] || ''}
                onChange={e => set(f.key, e.target.value)}
              />
            ) : (
              <input
                type="text"
                placeholder={f.placeholder || ''}
                value={values[f.key] || ''}
                onChange={e => set(f.key, e.target.value)}
              />
            )}
          </div>
        ))}
      </div>
      <div style={styles.formActions}>
        <button style={styles.cancelBtn} onClick={onCancel}>Cancel</button>
        <button style={styles.saveBtn} onClick={handleSave}>Save</button>
      </div>
    </div>
  )
}

function ItemRow({ item, fields, sectionKey, onDelete }) {
  const [expanded, setExpanded] = useState(false)
  const displayName = getDisplayName(item, sectionKey)
  const displaySub = getDisplaySub(item, sectionKey)
  const isWarm = sectionKey === 'warmleads'

  return (
    <div
      style={{ ...styles.row, ...(expanded ? styles.rowExpanded : {}), gridTemplateColumns: '1fr auto auto' }}
      onClick={() => setExpanded(e => !e)}
    >
      <div style={styles.rowMain}>
        <div style={styles.rowName}>{displayName}</div>
        {displaySub && <div style={styles.rowSub}>{displaySub}</div>}
        <div style={styles.badges}>
          {isWarm && item.stage && (
            <div style={{ ...styles.badge, ...stageStyle(item.stage) }}>{item.stage}</div>
          )}
          {item.status && (
            <div style={{ ...styles.badge, ...statusStyle(item.status) }}>{item.status}</div>
          )}
        </div>
        {expanded && (
          <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {fields.filter(f => f.key !== 'name' && f.key !== 'title' && f.key !== 'client' && f.key !== 'stage' && f.key !== 'status').map(f => {
              const val = item[f.key]
              if (!val) return null
              return (
                <div key={f.key} style={{ display: 'flex', gap: '12px', fontSize: '12px' }}>
                  <span style={{ fontFamily: 'var(--mono)', fontSize: '10px', color: 'var(--text-dim)', width: '80px', flexShrink: 0, paddingTop: '1px' }}>{f.label}</span>
                  <span style={{ color: 'var(--text-muted)' }}>{val}</span>
                </div>
              )
            })}
          </div>
        )}
      </div>
      <div style={styles.actions} onClick={e => e.stopPropagation()}>
        <button style={styles.deleteBtn} onClick={() => onDelete()}>
          <Trash2 size={13} />
        </button>
        {expanded ? <ChevronUp size={14} color="var(--text-dim)" /> : <ChevronDown size={14} color="var(--text-dim)" />}
      </div>
    </div>
  )
}

export default function LeadSection({ sectionKey, title, description, items, onSave }) {
  const [adding, setAdding] = useState(false)
  const fields = fieldsByType[sectionKey] || LEAD_FIELDS

  function handleAdd(values) {
    const updated = [...items, { ...values, id: Date.now() }]
    onSave(updated)
    setAdding(false)
  }

  function handleDelete(index) {
    const updated = items.filter((_, i) => i !== index)
    onSave(updated)
  }

  return (
    <div style={styles.container}>
      <div style={styles.topBar}>
        <div style={styles.sectionMeta}>
          <div style={styles.sectionLabel}>{title}</div>
          {description && <div style={styles.count}>{description}</div>}
          <div style={styles.count}>{items.length} {items.length === 1 ? 'entry' : 'entries'}</div>
        </div>
        <button style={styles.addBtn} onClick={() => setAdding(true)}>
          <Plus size={13} />
          Add
        </button>
      </div>

      {adding && (
        <AddForm
          fields={fields}
          onSave={handleAdd}
          onCancel={() => setAdding(false)}
        />
      )}

      <div style={styles.list}>
        {items.length === 0 && !adding && (
          <div style={styles.empty}>Nothing here yet. Add your first entry.</div>
        )}
        {items.map((item, i) => (
          <ItemRow
            key={item.id || i}
            item={item}
            fields={fields}
            sectionKey={sectionKey}
            onDelete={() => handleDelete(i)}
          />
        ))}
      </div>
    </div>
  )
}
