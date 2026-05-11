import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { useRef, useState, useCallback, useMemo, useEffect } from 'react'
import Rosary from './components/Rosary'
import SceneLighting from './components/SceneLighting'
import CameraController from './components/CameraController'
import MysterySelector from './components/MysterySelector'
import LanguageSelector from './components/LanguageSelector'
import { getMysteryForDay } from './data/mysteries'
import { LANGUAGES } from './data/languages'
import { PRAYERS_EN, PRAYERS_AM, MYSTERY_DETAILS_EN, MYSTERY_DETAILS_AM } from './data/prayers'
import PrayerDisplay from './components/PrayerDisplay'
import './App.css'

export default function App() {
  const [cameraMode, setCameraMode] = useState('overview') // 'overview', 'focus', 'free'
  const [cameraTarget, setCameraTarget] = useState(null)
  const controlsRef = useRef()
  const audioRef = useRef(null)

  // Audio state
  const [isMuted, setIsMuted] = useState(false)

  // Language
  const [lang, setLang] = useState('en')
  const t = LANGUAGES[lang].ui
  const currentPrayers = lang === 'am' ? PRAYERS_AM : PRAYERS_EN
  const currentMysteryDetails = lang === 'am' ? MYSTERY_DETAILS_AM : MYSTERY_DETAILS_EN

  // Audio Playback effect (browser autoplay requires interaction)
  useEffect(() => {
    const handleInteraction = () => {
      if (audioRef.current && audioRef.current.paused && !isMuted) {
        audioRef.current.volume = 0.4
        audioRef.current.play().catch(() => { })
      }
    }

    // Play immediately if allowed
    if (audioRef.current && !isMuted) {
      audioRef.current.volume = 0.4
      audioRef.current.play().catch(() => {
        // Fallback to waiting for interaction
        document.addEventListener('click', handleInteraction, { once: true })
      })
    }

    return () => document.removeEventListener('click', handleInteraction)
  }, [isMuted])

  // Default to today's recommended mystery
  const todayMystery = useMemo(() => getMysteryForDay(new Date().getDay()), [])
  const [selectedMystery, setSelectedMystery] = useState(todayMystery)
  const [panelOpen, setPanelOpen] = useState(false)

  const [activePrayer, setActivePrayer] = useState(null)

  const [fullSequence, setFullSequence] = useState([])
  const [currentSequenceIndex, setCurrentSequenceIndex] = useState(null)

  const handleSequenceReady = useCallback((seq) => {
    setFullSequence(seq)
  }, [])

  const handleFocus = useCallback((position, beadData) => {
    setCurrentSequenceIndex(null) // Break out of sequence if manually clicked
    setCameraTarget(position)
    setCameraMode('focus')
    if (beadData) setActivePrayer(beadData)
  }, [])

  const startRosary = useCallback(() => {
    if (fullSequence.length > 0) {
      setCurrentSequenceIndex(0)
      const firstBead = fullSequence[0]
      setCameraTarget(firstBead.position)
      setCameraMode('focus')
      setActivePrayer(firstBead.beadData)
    }
  }, [fullSequence])

  const handleNextBead = useCallback(() => {
    if (currentSequenceIndex !== null && currentSequenceIndex < fullSequence.length - 1) {
      const nextIndex = currentSequenceIndex + 1
      setCurrentSequenceIndex(nextIndex)
      const nextBead = fullSequence[nextIndex]
      setCameraTarget(nextBead.position)
      setCameraMode('focus')
      setActivePrayer(nextBead.beadData)
    } else {
      // Completed full rosary or sequence broken
      setCurrentSequenceIndex(null)
      setActivePrayer(null)
      setCameraMode('overview')
    }
  }, [currentSequenceIndex, fullSequence])

  const handleReset = useCallback(() => {
    setCurrentSequenceIndex(null)
    setCameraMode('overview')
  }, [])

  return (
    <div className={`app-container ${lang === 'am' ? 'lang-am' : ''}`}>
      <div className="title-overlay">
        <h1>{t.title}</h1>
        <p>{t[selectedMystery] || t.fiveDecades}</p>
      </div>

      <div className="bottom-controls">
        <button className="mute-btn" onClick={() => setIsMuted(!isMuted)}>
          {isMuted ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
              <line x1="23" y1="9" x2="17" y2="15"></line>
              <line x1="17" y1="9" x2="23" y2="15"></line>
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
            </svg>
          )}
        </button>
        <LanguageSelector selectedLang={lang} onSelectLang={setLang} />
      </div>

      <audio
        ref={audioRef}
        src="/Jean Paul Parascandalo - Anima Christi Marco Frisi.mp3"
        loop
        muted={isMuted}
      />

      <MysterySelector
        selectedMystery={selectedMystery}
        onSelectMystery={setSelectedMystery}
        isOpen={panelOpen}
        onToggle={() => setPanelOpen((o) => !o)}
        t={t}
      />

      {/* Action Buttons Container */}
      <div className="action-buttons">
        {cameraMode === 'overview' ? (
          <button className="reset-btn" onClick={startRosary} disabled={fullSequence.length === 0}>
            Start Praying
          </button>
        ) : (
          <button className="reset-btn" onClick={handleReset}>
            {t.resetView}
          </button>
        )}
      </div>

      <Canvas
        shadows
        camera={{ position: [0, 20, 0.01], fov: 50 }}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.2,
        }}
        style={{ height: '100vh', width: '100vw' }}
      >
        <SceneLighting />
        <Rosary
          onBeadClick={handleFocus}
          startLabel={t.startHere}
          prayers={currentPrayers}
          mysteryDetails={currentMysteryDetails[selectedMystery]}
          onSequenceReady={handleSequenceReady}
          activeBeadIndex={currentSequenceIndex !== null ? fullSequence[currentSequenceIndex]?.index : null}
        />

        <CameraController mode={cameraMode} targetPos={cameraTarget} controlsRef={controlsRef} />

        <OrbitControls
          ref={controlsRef}
          enablePan={true}
          enableZoom={true}
          enableRotate={false}
          minDistance={1}
          maxDistance={35}
          autoRotate={false}
          autoRotateSpeed={0}
          maxPolarAngle={0}
          minPolarAngle={0}
          listenToKeyEvents={window}
          mouseButtons={{
            LEFT: THREE.MOUSE.PAN,
            MIDDLE: THREE.MOUSE.DOLLY,
            RIGHT: THREE.MOUSE.PAN
          }}
          touches={{
            ONE: THREE.TOUCH.PAN,
            TWO: THREE.TOUCH.DOLLY_PAN
          }}
          onStart={() => {
            if (cameraMode !== 'free') setCameraMode('free')
          }}
        />
      </Canvas>

      <PrayerDisplay
        activePrayer={activePrayer}
        onCompleteBead={currentSequenceIndex !== null ? handleNextBead : undefined}
      />
    </div>
  )
}
