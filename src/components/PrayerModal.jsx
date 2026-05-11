import React from 'react'
import './PrayerModal.css'

export default function PrayerModal({ activePrayer, onClose }) {
  if (!activePrayer) return null

  return (
    <div className="prayer-modal-overlay" onClick={onClose}>
      <div className="prayer-modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="prayer-close-btn" onClick={onClose}>×</button>
        
        {activePrayer.isMystery ? (
          <div className="mystery-content">
            <h2 className="mystery-title">{activePrayer.title}</h2>
            <div className="mystery-verse">"{activePrayer.verse}"</div>
            <p className="mystery-desc">{activePrayer.description}</p>
          </div>
        ) : (
          <div className="standard-prayer-content">
            <h2 className="prayer-title">{activePrayer.title}</h2>
            <p className="prayer-text">{activePrayer.text}</p>
          </div>
        )}
      </div>
    </div>
  )
}
