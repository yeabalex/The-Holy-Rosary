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
      'First Decade: The Annunciation of Gabriel to Mary (Luke 1:26-38)',
      'Second Decade: The Visitation of Mary to Elizabeth (Luke 1:39-56)',
      'Third Decade: The Birth of Our Lord (Luke 2:1-21)',
      'Fourth Decade: The Presentation of Our Lord (Luke 2:22-38)',
      'Fifth Decade: The Finding of Our Lord in the Temple (Luke 2:41-52)',
    ],
  },
  sorrowful: {
    name: 'Sorrowful Mysteries',
    days: ['Tuesday', 'Friday'],
    color: '#8b3a3a',
    mysteries: [
      'First Decade: The Agony of Our Lord in the Garden (Matthew 26:36-56)',
      'Second Decade: Our Lord is Scourged at the Pillar (Matthew 27:26)',
      'Third Decade: Our Lord is Crowned with Thorns (Matthew 27:27-31)',
      'Fourth Decade: Our Lord Carries the Cross to Calvary (Matthew 27:32)',
      'Fifth Decade: The Crucifixion of Our Lord (Matthew 27:33-56)',
    ],
  },
  glorious: {
    name: 'Glorious Mysteries',
    days: ['Wednesday', 'Sunday'],
    color: '#c9a03c',
    mysteries: [
      'First Decade: The Glorious Resurrection of Our Lord (John 20:1-29)',
      'Second Decade: The Ascension of Our Lord (Luke 24:36-53)',
      'Third Decade: The Descent of the Holy Spirit at Pentecost (Acts 2:1-41)',
      'Fourth Decade: The Assumption of Mary into Heaven',
      'Fifth Decade: The Coronation of Mary as Queen of Heaven and Earth',
    ],
  },
  luminous: {
    name: 'Luminous Mysteries',
    days: ['Thursday'],
    color: '#6a8caf',
    mysteries: [
      'First Decade: The Baptism of Our Lord in the River Jordan (Matthew 3:13-16)',
      'Second Decade: The Wedding at Cana, when Christ manifested Himself (Jn 2:1-11)',
      'Third Decade: The Proclamation of the Kingdom of God (Mark 1:14-15)',
      'Fourth Decade: The Transfiguration of Our Lord (Matthew 17:1-8)',
      'Fifth Decade: The Last Supper, when Our Lord gave us the Holy Eucharist (Mt 26)',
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
