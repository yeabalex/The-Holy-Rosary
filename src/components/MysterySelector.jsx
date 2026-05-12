import { useMemo, useState } from 'react'
import { MYSTERIES, getMysteryForDay } from '../data/mysteries'
import './MysterySelector.css'

/**
 * Overlay panel for selecting the day and mystery set.
 *
 * @param {Object} props
 * @param {string} props.selectedMystery - Currently selected mystery key
 * @param {Function} props.onSelectMystery - Called with mystery key
 * @param {boolean} props.isOpen - Whether the panel is visible
 * @param {Function} props.onToggle - Toggle panel visibility
 * @param {Object} props.t - Translation strings
 */
export default function MysterySelector({ selectedMystery, onSelectMystery, isOpen, onToggle, t, children }) {
  const todayIndex = new Date().getDay()
  const todayMystery = useMemo(() => getMysteryForDay(todayIndex), [todayIndex])
  const [expandedKey, setExpandedKey] = useState(null)

  const mysteryKeys = Object.keys(MYSTERIES)

  return (
    <>
      {/* Toggle button */}
      <button className="mystery-toggle" onClick={onToggle}>
        <span className="mystery-toggle-icon">{isOpen ? '✕' : '☩'}</span>
        <span className="mystery-toggle-label">
          {isOpen ? t.close : (t[selectedMystery] || t.mysteries)}
        </span>
      </button>

      {/* Panel */}
      <div className={`mystery-panel ${isOpen ? 'mystery-panel--open' : ''}`}>
        <div className="mystery-panel-inner">
          {/* Day selector */}
          <div className="mystery-section">
            <h3 className="mystery-section-title">{t.day}</h3>
            <div className="day-grid">
              {t.days.map((day, i) => {
                const mysteryForDay = getMysteryForDay(i)
                const isToday = i === todayIndex
                const isSelected = selectedMystery === mysteryForDay

                return (
                  <button
                    key={i}
                    className={`day-btn ${isToday ? 'day-btn--today' : ''} ${isSelected ? 'day-btn--selected' : ''}`}
                    onClick={() => onSelectMystery(mysteryForDay)}
                  >
                    <span className="day-abbr">{day.slice(0, 3)}</span>
                    {isToday && <span className="day-today-dot" />}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Mystery set selector */}
          <div className="mystery-section">
            <h3 className="mystery-section-title">{t.mysteries}</h3>
            <div className="mystery-list">
              {mysteryKeys.map((key) => {
                const mystery = MYSTERIES[key]
                const isSelected = selectedMystery === key
                const isRecommended = key === todayMystery

                return (
                  <div
                    key={key}
                    className={`mystery-card ${isSelected ? 'mystery-card--selected' : ''}`}
                    style={{ '--mystery-accent': mystery.color }}
                  >
                    <div 
                      className="mystery-card-top"
                      onClick={() => { onSelectMystery(key); onToggle() }}
                    >
                      <div className="mystery-card-header">
                        <span className="mystery-card-name">{t[key]}</span>
                        {isRecommended && <span className="mystery-card-badge">{t.today}</span>}
                      </div>
                      <span className="mystery-card-days">{mystery.days.join(' & ')}</span>
                    </div>

                    <button 
                      className={`mystery-expand-btn ${expandedKey === key ? 'mystery-expand-btn--open' : ''}`}
                      onClick={(e) => {
                        e.stopPropagation()
                        setExpandedKey(expandedKey === key ? null : key)
                      }}
                      title="View Decades"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="6 9 12 15 18 9"></polyline>
                      </svg>
                    </button>

                    <div className={`mystery-decades-list ${expandedKey === key ? 'mystery-decades-list--open' : ''}`}>
                      {mystery.mysteries.map((decade, idx) => (
                        <div key={idx} className="mystery-decade-item">
                          {decade}
                        </div>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
          
          {children}
        </div>
      </div>
    </>
  )
}
