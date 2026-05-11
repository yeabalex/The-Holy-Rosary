import { LANGUAGES, LANGUAGE_KEYS } from '../data/languages'
import './LanguageSelector.css'

/**
 * Language dropdown selector.
 *
 * @param {Object} props
 * @param {string} props.selectedLang - Current language code ('en', 'am', 'la')
 * @param {Function} props.onSelectLang - Called with language code
 */
export default function LanguageSelector({ selectedLang, onSelectLang }) {
  const current = LANGUAGES[selectedLang]

  return (
    <div className="lang-selector">
      {LANGUAGE_KEYS.map((key) => {
        const lang = LANGUAGES[key]
        const isSelected = key === selectedLang

        return (
          <button
            key={key}
            className={`lang-btn ${isSelected ? 'lang-btn--selected' : ''}`}
            onClick={() => onSelectLang(key)}
            title={key !== 'en' ? 'Coming Soon' : lang.name}
            disabled={key !== 'en'}
          >
            {lang.nativeName}
          </button>
        )
      })}
    </div>
  )
}
