/**
 * Rosary mysteries data.
 * Each set has a name, associated days, and 5 mystery titles (one per decade).
 * Prayer content will be added later.
 */

export const MYSTERIES = {
  joyful: {
    name: 'Joyful Mysteries',
    days: ['Monday', 'Saturday'],
    color: '#c9a03c',
    mysteries: [
      '1st: The Annunciation',
      '2nd: The Visitation',
      '3rd: The Nativity',
      '4th: The Presentation',
      '5th: The Finding in the Temple',
    ],
  },
  sorrowful: {
    name: 'Sorrowful Mysteries',
    days: ['Tuesday', 'Friday'],
    color: '#8b3a3a',
    mysteries: [
      '1st: The Agony in the Garden',
      '2nd: The Scourging at the Pillar',
      '3rd: The Crowning with Thorns',
      '4th: The Carrying of the Cross',
      '5th: The Crucifixion',
    ],
  },
  glorious: {
    name: 'Glorious Mysteries',
    days: ['Wednesday', 'Sunday'],
    color: '#c9a03c',
    mysteries: [
      '1st: The Resurrection',
      '2nd: The Ascension',
      '3rd: The Descent of the Holy Spirit',
      '4th: The Assumption',
      '5th: The Coronation of the Blessed Virgin',
    ],
  },
  luminous: {
    name: 'Luminous Mysteries',
    days: ['Thursday'],
    color: '#6a8caf',
    mysteries: [
      '1st: The Baptism of Christ',
      '2nd: The Wedding at Cana',
      '3rd: The Proclamation of the Kingdom',
      '4th: The Transfiguration',
      '5th: The Institution of the Eucharist',
    ],
  },
}

/**
 * Returns the recommended mystery set key for a given day of the week.
 * @param {number} dayIndex - 0 = Sunday, 1 = Monday, ... 6 = Saturday
 * @returns {string} Mystery set key
 */
export function getMysteryForDay(dayIndex) {
  const dayMap = {
    0: 'glorious',   // Sunday
    1: 'joyful',     // Monday
    2: 'sorrowful',  // Tuesday
    3: 'glorious',   // Wednesday
    4: 'luminous',   // Thursday
    5: 'sorrowful',  // Friday
    6: 'joyful',     // Saturday
  }
  return dayMap[dayIndex]
}

export const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
