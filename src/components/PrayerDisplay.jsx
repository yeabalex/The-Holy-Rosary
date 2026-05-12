import React, { useState, useEffect } from 'react'
import './PrayerDisplay.css'

export default function PrayerDisplay({ activePrayer, onCompleteBead, onClose }) {
  const [displayedText, setDisplayedText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)

  const prayersArray = Array.isArray(activePrayer) ? activePrayer : (activePrayer ? [activePrayer] : [])
  const currentPrayer = prayersArray[currentIndex]

  useEffect(() => {
    setCurrentIndex(0)
  }, [activePrayer])

  useEffect(() => {
    if (!currentPrayer) {
      setDisplayedText('')
      return
    }
    
    const fullText = currentPrayer.isMystery 
      ? `"${currentPrayer.verse}"\n\n${currentPrayer.description}`
      : currentPrayer.text

    let i = 0
    setDisplayedText('')
    
    const interval = setInterval(() => {
      setDisplayedText(fullText.slice(0, i))
      i++
      if (i > fullText.length) {
        clearInterval(interval)
      }
    }, 20) // ms per character

    return () => clearInterval(interval)
  }, [currentPrayer])

  if (!currentPrayer) return null

  const handleNext = () => {
    if (currentIndex < prayersArray.length - 1) {
      setCurrentIndex(currentIndex + 1)
    } else if (onCompleteBead) {
      onCompleteBead()
    }
  }

  const isLastPrayerInBead = currentIndex >= prayersArray.length - 1

  return (
    <div className="prayer-display-container">
      {onClose && (
        <button className="prayer-close-btn" onClick={onClose} aria-label="Close">
          ✕
        </button>
      )}
      <h2 className="prayer-display-title">{currentPrayer.title}</h2>
      <div className="prayer-display-text">{displayedText}</div>
      {(!isLastPrayerInBead || onCompleteBead) && (
        <button className="prayer-next-btn" onClick={handleNext}>
          {!isLastPrayerInBead ? 'Next Prayer →' : 'Next Bead →'}
        </button>
      )}
    </div>
  )
}
