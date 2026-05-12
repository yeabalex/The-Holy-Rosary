import { useMemo, Suspense, useEffect } from 'react'
import Bead from './Bead'
import Chain from './Chain'
import Medal from './Medal'
import Crucifix from './Crucifix'
import StartIndicator from './StartIndicator'

/**
 * Generates bead positions for the main 5-decade loop.
 *
 * 54 beads total on loop: 5 decades (10 Hail Marys each) + 4 Our Fathers between them.
 * Arranged along an ellipse in the XZ plane, starting from the left of the medal.
 *
 * @param {number} startNumber - The prayer order number to start from
 * @param {Array} medalBailPos - The [x,y,z] connection point for the chain
 */
function generateMainLoop(radiusX = 2.8, radiusZ = 3.5, startNumber = 8, medalBailPos = [0, 0, 3.56]) {
  const beads = []
  const chainPoints = []

  const DECADES = 5
  const HAIL_MARY_PER_DECADE = 10
  const ourFatherWeight = 1.8
  const hailMaryWeight = 1.0
  const medalGapWeight = 1.8 // Space at the bottom for the medal

  const totalWeight = medalGapWeight + (DECADES - 1) * ourFatherWeight + (DECADES * HAIL_MARY_PER_DECADE) * hailMaryWeight

  // Start offset to the RIGHT side (counter-clockwise)
  let currentAngle = Math.PI / 2 - (medalGapWeight / totalWeight) * Math.PI 
  let orderNum = 11 // Start from 11 since Medal is 10

  // Start chain at the medal
  chainPoints.push(medalBailPos)

  for (let d = 0; d < DECADES; d++) {
    // Only add Our Father bead BETWEEN decades
    if (d > 0) {
      const ofStep = (ourFatherWeight / totalWeight) * Math.PI * 2
      currentAngle -= ofStep / 2

      const ofX = Math.cos(currentAngle) * radiusX
      const ofZ = Math.sin(currentAngle) * radiusZ
      
      const labelOffset = [Math.cos(currentAngle) * 0.4, 0, Math.sin(currentAngle) * 0.4]

      const ofNumberLabel = `${orderNum}-${orderNum + 3}`

      beads.push({ 
        position: [ofX, 0, ofZ], 
        isOurFather: true, 
        index: beads.length, 
        number: ofNumberLabel, // Label as "21-24"
        mysteryIndex: d,
        labelOffset
      })
      chainPoints.push([ofX, 0, ofZ])

      currentAngle -= ofStep / 2
      orderNum += 4 // Advance numbering by 4 for the group
    }

    // 10 Hail Mary beads
    for (let h = 0; h < HAIL_MARY_PER_DECADE; h++) {
      const hmStep = (hailMaryWeight / totalWeight) * Math.PI * 2
      currentAngle -= hmStep / 2

      const hmX = Math.cos(currentAngle) * radiusX
      const hmZ = Math.sin(currentAngle) * radiusZ
      
      const labelOffset = [Math.cos(currentAngle) * 0.25, 0, Math.sin(currentAngle) * 0.25]

      beads.push({ 
        position: [hmX, 0, hmZ], 
        isOurFather: false, 
        index: beads.length, 
        number: orderNum++,
        labelOffset
      })
      chainPoints.push([hmX, 0, hmZ])

      currentAngle -= hmStep / 2
    }
  }

  // End chain back at the medal
  chainPoints.push(medalBailPos)

  return { beads, chainPoints }
}

/**
 * Generates the pendant tail positions with prayer order numbers:
 *   Medal(7) → Our Father(2) → 3 Hail Mary(3,4,5) → Our Father(6) → Crucifix(1)
 *
 * Standard rosary prayer order (pendant, bottom-up):
 *   1 = Crucifix (Sign of Cross / Apostles' Creed)
 *   2 = 1st Our Father bead
 *   3 = 1st Hail Mary
 *   4 = 2nd Hail Mary
 *   5 = 3rd Hail Mary
 *   6 = 2nd Our Father bead (Glory Be)
 *   7 = Medal (announce 1st mystery)
 */
function generatePendantTail(medalPosition) {
  const [mx, my, mz] = medalPosition
  const spacing = 0.35
  const beads = []
  const chainPoints = []

  const medalGap = 0.65
  chainPoints.push([mx, my, mz])

  // Bead closest to Medal — prayer order #7-10
  const of1Pos = [mx, my, mz + medalGap]
  beads.push({ position: of1Pos, isOurFather: true, index: 100, number: "7-10", labelOffset: [0.45, 0, 0] })
  chainPoints.push(of1Pos)

  // 3 Hail Mary beads — prayer order #6, #5, #4
  for (let i = 0; i < 3; i++) {
    const hmPos = [mx, my, mz + medalGap + spacing * (i + 1.5)]
    beads.push({ position: hmPos, isOurFather: false, index: 101 + i, number: 6 - i, labelOffset: [0.35, 0, 0] })
    chainPoints.push(hmPos)
  }

  // Bead closest to Crucifix — prayer order #3
  const ofPos = [mx, my, mz + medalGap + spacing * 5]
  beads.push({ position: ofPos, isOurFather: true, index: 104, number: 3, labelOffset: [0.35, 0, 0] })
  chainPoints.push(ofPos)

  // Crucifix position — prayer order #1-2
  const crucifixPos = [mx, my, mz + medalGap + spacing * 6.5]
  chainPoints.push(crucifixPos)

  return { beads, chainPoints, crucifixPos }
}

/**
 * The full 5-decade rosary with medal and crucifix.
 * Prayer order: Crucifix(1) → pendant beads(2-6) → Medal(7) → loop beads(8-62)
 *
 * @param {Object} props
 * @param {Function} props.onBeadClick - Called with [x,y,z] world position when any element is clicked
 * @param {Object} props.prayers - Dictionary of basic prayers
 * @param {Array} props.mysteryDetails - Array of 5 mystery details for the selected mystery
 */
export default function Rosary({ onBeadClick, startLabel, prayers, mysteryDetails, onSequenceReady, activeBeadIndex, isStarted }) {
  const layout = useMemo(() => {
    const medalPos = [0, 0, 3.82]
    const pendant = generatePendantTail(medalPos)
    // Main loop starts at #8 (after pendant 1-6 + medal 7)
    const mainLoop = generateMainLoop(2.8, 3.5, 8)

    return { mainLoop, medalPos, pendant }
  }, [])

  const { mainLoop, medalPos, pendant } = layout

  useEffect(() => {
    if (!onSequenceReady) return

    // Build ordered sequence
    const sequence = []
    
    // 1. Crucifix
    sequence.push({
      position: pendant.crucifixPos,
      beadData: [prayers?.signOfCross, prayers?.apostlesCreed].filter(Boolean),
      index: "crucifix"
    })

    // 2. Pendant beads (order 3, 4, 5, 6, 7-10)
    // pendant.beads are currently in order: "7-10" (index 0), 6 (index 1), 5 (index 2), 4 (index 3), 3 (index 4)
    // We want reverse order for the praying sequence (from crucifix up to medal)
    const reversedPendant = [...pendant.beads].reverse()
    reversedPendant.forEach(bead => {
      let beadData = [prayers?.hailMary]
      if (bead.number === 3) beadData = [prayers?.ourFather]
      else if (bead.number === "7-10") {
        beadData = [
          prayers?.gloryBe,
          prayers?.fatimaPrayer,
          mysteryDetails?.[0] ? { isMystery: true, ...mysteryDetails[0] } : null,
          prayers?.ourFather
        ].filter(Boolean)
      }
      sequence.push({ position: bead.position, beadData, number: bead.number, index: bead.index })
    })

    // 3. Main loop (11-76)
    mainLoop.beads.forEach(bead => {
      let beadData = [prayers?.hailMary]
      if (bead.isOurFather && bead.mysteryIndex !== undefined) {
        const m = mysteryDetails?.[bead.mysteryIndex]
        beadData = [
          prayers?.gloryBe,
          prayers?.fatimaPrayer,
          m ? { isMystery: true, ...m } : null,
          prayers?.ourFather
        ].filter(Boolean)
      }
      sequence.push({ position: bead.position, beadData, number: bead.number, index: bead.index })
    })

    // 4. Closing Medal
    sequence.push({
      position: medalPos,
      beadData: [
        prayers?.gloryBe,
        prayers?.fatimaPrayer,
        prayers?.hailHolyQueen,
        prayers?.oGodWhose,
        prayers?.signOfCross
      ].filter(Boolean),
      index: "medal"
    })

    onSequenceReady(sequence)
  }, [layout, prayers, mysteryDetails, onSequenceReady])

  return (
    <group rotation={[0, 0, 0]} position={[0, 0, 0]}>
      {/* ---- Main loop chain ---- */}
      <Chain points={mainLoop.chainPoints} closed={false} />

      {/* ---- Main loop beads (11–76) ---- */}
      {mainLoop.beads.map((bead, i) => {
        let beadData = [prayers?.hailMary]
        if (bead.isOurFather && bead.mysteryIndex !== undefined) {
          const m = mysteryDetails?.[bead.mysteryIndex]
          beadData = [
            prayers?.gloryBe,
            prayers?.fatimaPrayer,
            m ? { isMystery: true, ...m } : null,
            prayers?.ourFather
          ].filter(Boolean)
        }

        return (
          <Bead
            key={`loop-${i}`}
            position={bead.position}
            isOurFather={bead.isOurFather}
            index={bead.index}
            radius={0.09}
            onClick={onBeadClick}
            number={bead.number}
            beadData={beadData}
            labelOffset={bead.labelOffset}
            isActive={activeBeadIndex === bead.index}
          />
        )
      })}

      {/* ---- Medal (#77-81) ---- */}
      <Suspense fallback={null}>
        <Medal
          position={medalPos}
          radius={0.22}
          onClick={onBeadClick}
          number="77-81"
          beadData={[
            prayers?.gloryBe,
            prayers?.fatimaPrayer,
            prayers?.hailHolyQueen,
            prayers?.oGodWhose,
            prayers?.signOfCross
          ].filter(Boolean)}
          isActive={activeBeadIndex === "medal"}
        />
      </Suspense>

      {/* ---- Pendant tail chain ---- */}
      <Chain points={pendant.chainPoints} closed={false} />

      {/* ---- Pendant tail beads (3–10) ---- */}
      {pendant.beads.map((bead, i) => {
        let beadData = [prayers?.hailMary]
        if (bead.number === 3) beadData = [prayers?.ourFather]
        else if (bead.number === "7-10") {
          beadData = [
            prayers?.gloryBe,
            prayers?.fatimaPrayer,
            mysteryDetails?.[0] ? { isMystery: true, ...mysteryDetails[0] } : null,
            prayers?.ourFather
          ].filter(Boolean)
        }

        return (
          <Bead
            key={`pendant-${i}`}
            position={bead.position}
            isOurFather={bead.isOurFather}
            index={bead.index}
            radius={0.09}
            onClick={onBeadClick}
            number={bead.number}
            beadData={beadData}
            labelOffset={bead.labelOffset}
            isActive={activeBeadIndex === bead.index}
          />
        )
      })}

      {/* ---- Crucifix (#1-2) ---- */}
      <Suspense fallback={null}>
        <Crucifix
          position={pendant.crucifixPos}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={1}
          onClick={onBeadClick}
          number="1-2"
          beadData={[prayers?.signOfCross, prayers?.apostlesCreed].filter(Boolean)}
          isActive={activeBeadIndex === "crucifix"}
        />
      </Suspense>

      {/* ---- Start here indicator ---- */}
      {!isStarted && (
        <StartIndicator position={pendant.crucifixPos} label={startLabel || 'Start here'} />
      )}
    </group>
  )
}
