import React from 'react'

export function BananaMascot({ mood = 'happy', mode = 'scout', size = 84, onPoke, poked = false }: any) {
  const animClass = poked
    ? 'anim-poke'
    : mood === 'panicking' || mood === 'dead'
      ? 'anim-panic'
      : 'anim-float'

  const bgCircle: Record<string, string> = {
    zen: '#D3F9D8',
    happy: '#EBFBEE',
    party: '#FFF3BF',
    smug: '#FFF9DB',
    sarcastic: '#F3F0FF',
    judging: '#FFE8CC',
    sweating: '#FFF4E6',
    crying: '#E7F5FF',
    panicking: '#FFE3E3',
    dead: '#FFC9C9',
  }

  return (
    <button
      type="button"
      onClick={onPoke}
      title="Toccami per una perla di saggezza!"
      className={`shrink-0 focus:outline-none cursor-pointer select-none touch-manipulation ${animClass}`}
    >
      <svg width={size} height={size} viewBox="0 0 140 140" className="drop-shadow-[2px_4px_0px_#2C1E14]">
        <circle cx="70" cy="70" r="56" fill={bgCircle[mood] || '#EBFBEE'} stroke="#2C1E14" strokeWidth="4.5" />
        <path d="M77 20 C81 11, 88 10, 92 15 C94 18, 90 23, 85 24" fill="#8D6E63" stroke="#2C1E14" strokeWidth="3.5" strokeLinecap="round" />
        <path
          d="M78 20 C42 30, 34 74, 52 108 C60 120, 78 122, 88 112 C96 102, 92 78, 88 60 C86 44, 90 32, 86 24 Z"
          fill="#FFE066"
          stroke="#2C1E14"
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        <path d="M51 86 C46 66, 51 44, 70 30" fill="none" stroke="#FFF9DB" strokeWidth="4" strokeLinecap="round" />

        {mode === 'scout' ? (
          <g>
            <path d="M62 91 L46 114 L60 112 L67 93 Z" fill="#374151" stroke="#2C1E14" strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M50 110 L59 109" stroke="#1E3A8A" strokeWidth="3" strokeLinecap="round" />
            <path d="M69 91 L86 114 L71 117 L64 93 Z" fill="#4B5563" stroke="#2C1E14" strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M73 113 L82 111" stroke="#1E3A8A" strokeWidth="3" strokeLinecap="round" />
            <path d="M37 77 Q66 91 96 76 C100 76 100 88 94 89 Q66 103 38 89 C33 87 33 77 37 77 Z" fill="#4B5563" stroke="#2C1E14" strokeWidth="3.8" strokeLinejoin="round" />
            <path d="M40 85 Q66 98 93 85" fill="none" stroke="#1E3A8A" strokeWidth="3.2" strokeLinecap="round" />
            <rect x="59" y="84" width="15" height="12" rx="4" fill="#B07D56" stroke="#2C1E14" strokeWidth="3.2" />
            <path d="M62 88 L71 88 M62 92 L71 92" stroke="#2C1E14" strokeWidth="1.6" strokeLinecap="round" />
          </g>
        ) : (
          <g>
            <path d="M48 86 L42 110 L54 112 L58 88 Z" fill="#3B5BDB" stroke="#2C1E14" strokeWidth="3.4" strokeLinejoin="round" />
            <path d="M43 105 L53 107" stroke="#FFD43B" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M39 78 Q66 90 95 77 C99 77 99 88 93 89 Q66 101 39 89 C34 87 34 78 39 78 Z" fill="#4C6EF5" stroke="#2C1E14" strokeWidth="3.6" strokeLinejoin="round" />
            <circle cx="67" cy="88" r="6.5" fill="#FFD43B" stroke="#2C1E14" strokeWidth="2.6" />
            <circle cx="67" cy="88" r="2" fill="#2C1E14" />
          </g>
        )}

        {mood === 'zen' && (
          <>
            <rect x="46" y="47" width="17" height="12" rx="3" fill="#2C1E14" />
            <rect x="67" y="47" width="17" height="12" rx="3" fill="#2C1E14" />
            <line x1="63" y1="52" x2="67" y2="52" stroke="#2C1E14" strokeWidth="3" />
            <line x1="49" y1="50" x2="54" y2="50" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
            <line x1="70" y1="50" x2="75" y2="50" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
            <path d="M58 66 Q65 73 72 66" fill="none" stroke="#2C1E14" strokeWidth="3.4" strokeLinecap="round" />
            <text x="98" y="38" fontSize="18">🌴</text>
          </>
        )}

        {mood === 'happy' && (
          <>
            <ellipse cx="55" cy="54" rx="6" ry="7.5" fill="#FFFFFF" stroke="#2C1E14" strokeWidth="3" />
            <circle cx="56" cy="55" r="3" fill="#2C1E14" />
            <path d="M69 55 Q75 48 81 55" fill="none" stroke="#2C1E14" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="46" cy="63" r="3.5" fill="#FFA8A8" />
            <circle cx="84" cy="63" r="3.5" fill="#FFA8A8" />
            <path d="M58 65 Q65 73 72 65" fill="none" stroke="#2C1E14" strokeWidth="3.4" strokeLinecap="round" />
            <text x="100" y="38" fontSize="16">✨</text>
          </>
        )}

        {mood === 'party' && (
          <>
            <text x="47" y="60" fontSize="15">⭐</text>
            <text x="67" y="60" fontSize="15">⭐</text>
            <path d="M57 65 Q65 77 73 65 Z" fill="#E03131" stroke="#2C1E14" strokeWidth="2.8" />
            <text x="98" y="36" fontSize="18">🎉</text>
          </>
        )}

        {mood === 'smug' && (
          <>
            <path d="M49 46 L61 48" stroke="#2C1E14" strokeWidth="3" strokeLinecap="round" />
            <path d="M69 47 Q76 42 82 47" fill="none" stroke="#2C1E14" strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="55" cy="55" rx="5.5" ry="6" fill="#FFFFFF" stroke="#2C1E14" strokeWidth="2.8" />
            <circle cx="57" cy="55" r="2.8" fill="#2C1E14" />
            <ellipse cx="75" cy="55" rx="5.5" ry="6" fill="#FFFFFF" stroke="#2C1E14" strokeWidth="2.8" />
            <circle cx="77" cy="55" r="2.8" fill="#2C1E14" />
            <path d="M58 67 Q67 71 74 64" fill="none" stroke="#2C1E14" strokeWidth="3.2" strokeLinecap="round" />
            <text x="100" y="40" fontSize="16">😏</text>
          </>
        )}

        {mood === 'sarcastic' && (
          <>
            <ellipse cx="55" cy="55" rx="6" ry="6.5" fill="#FFFFFF" stroke="#2C1E14" strokeWidth="2.8" />
            <circle cx="58" cy="56" r="2.8" fill="#2C1E14" />
            <line x1="48" y1="51" x2="62" y2="51" stroke="#2C1E14" strokeWidth="3.5" strokeLinecap="round" />
            <ellipse cx="75" cy="55" rx="6" ry="6.5" fill="#FFFFFF" stroke="#2C1E14" strokeWidth="2.8" />
            <circle cx="78" cy="56" r="2.8" fill="#2C1E14" />
            <line x1="68" y1="51" x2="82" y2="51" stroke="#2C1E14" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="58" y1="68" x2="72" y2="67" stroke="#2C1E14" strokeWidth="3.2" strokeLinecap="round" />
            <text x="100" y="40" fontSize="16">🙄</text>
          </>
        )}

        {mood === 'judging' && (
          <>
            <path d="M48 46 L61 51" stroke="#2C1E14" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M82 46 L69 51" stroke="#2C1E14" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="55" cy="56" r="3.5" fill="#2C1E14" />
            <circle cx="75" cy="56" r="3.5" fill="#2C1E14" />
            <path d="M58 69 Q65 64 72 69" fill="none" stroke="#2C1E14" strokeWidth="3.2" strokeLinecap="round" />
            <text x="98" y="38" fontSize="18">💢</text>
          </>
        )}

        {mood === 'sweating' && (
          <>
            <ellipse cx="55" cy="54" rx="6" ry="7" fill="#FFFFFF" stroke="#2C1E14" strokeWidth="2.8" />
            <circle cx="55" cy="55" r="2.8" fill="#2C1E14" />
            <ellipse cx="75" cy="54" rx="6" ry="7" fill="#FFFFFF" stroke="#2C1E14" strokeWidth="2.8" />
            <circle cx="75" cy="55" r="2.8" fill="#2C1E14" />
            <path d="M57 68 Q61 64 65 68 Q69 72 73 68" fill="none" stroke="#2C1E14" strokeWidth="3" strokeLinecap="round" />
            <text x="96" y="48" fontSize="18">💦</text>
          </>
        )}

        {mood === 'crying' && (
          <>
            <path d="M49 54 Q55 49 61 54" fill="none" stroke="#2C1E14" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M69 54 Q75 49 81 54" fill="none" stroke="#2C1E14" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M53 57 L52 75" stroke="#339AF0" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M77 57 L78 75" stroke="#339AF0" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M59 69 Q65 63 71 69" fill="none" stroke="#2C1E14" strokeWidth="3.2" strokeLinecap="round" />
            <text x="98" y="42" fontSize="17">💧</text>
          </>
        )}

        {mood === 'panicking' && (
          <>
            <ellipse cx="55" cy="54" rx="7" ry="8.5" fill="#FFFFFF" stroke="#2C1E14" strokeWidth="3" />
            <circle cx="55" cy="54" r="2.2" fill="#2C1E14" />
            <ellipse cx="75" cy="54" rx="7" ry="8.5" fill="#FFFFFF" stroke="#2C1E14" strokeWidth="3" />
            <circle cx="75" cy="54" r="2.2" fill="#2C1E14" />
            <ellipse cx="65" cy="69" rx="5.5" ry="6.5" fill="#2C1E14" />
            <text x="97" y="40" fontSize="18">⚡</text>
          </>
        )}

        {mood === 'dead' && (
          <>
            <path d="M50 49 L60 59 M60 49 L50 59" stroke="#2C1E14" strokeWidth="3.6" strokeLinecap="round" />
            <path d="M70 49 L80 59 M80 49 L70 59" stroke="#2C1E14" strokeWidth="3.6" strokeLinecap="round" />
            <path d="M58 67 Q65 64 72 68" fill="none" stroke="#2C1E14" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M65 67 Q68 77 72 68" fill="#FF6B6B" stroke="#2C1E14" strokeWidth="2.5" />
            <text x="98" y="38" fontSize="18">💫</text>
          </>
        )}
      </svg>
    </button>
  )
}

export function EmojiConfetti({ emojis }: { emojis: string[] | null }) {
  if (!emojis) return null
  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {emojis.map((emoji, i) => (
        <span
          key={i}
          className="anim-fall absolute text-3xl"
          style={{
            left: `${8 + i * 9}%`,
            animationDelay: `${(i % 4) * 0.11}s`,
          }}
        >
          {emoji}
        </span>
      ))}
    </div>
  )
}
