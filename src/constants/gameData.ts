export {
  SARCASTIC_TIPS_SCOUT,
  SARCASTIC_TIPS_NORMAL,
  ANNOYED_POKES,
  getPersonalizedPhrases,
} from './bananaPhrases'

export const AVATARS_SCOUT = [
  '🍌', '⚜️', '🏕️', '⛺', '🔥', '🧭', '🥾', '🎒', '🗺️', '🔦',
  '🐺', '🐻', '🐆', '🐍', '🐘', '🐒', '🦊', '🦉', '🦅', '🦝',
  '🦥', '🐗', '🦌', '🐿️', '🦔', '🦡', '🦦', '🦫', '🐇', '🐢',
  '🐸', '🐝', '🐞', '🦋', '🦈', '🐬', '🦀', '🦖', '🐉', '🦄',
  '🌲', '🌳', '🌴', '🌿', '🍀', '🍁', '🍄', '⛰️', '🏔️', '🌋',
  '🌊', '☀️', '🌙', '⭐', '🌈', '⚡', '🌧️', '❄️', '🕯️', '🔭',
  '🎸', '🥁', '🪕', '🪓', '🪢', '🛶', '⛵', '🚴', '🧗', '🚩',
  '🍕', '🍝', '🍔', '🌮', '🍫', '🍪', '🍡', '🍎', '☕', '🧃',
  '😎', '🤠', '🥳', '🤓', '🫡', '🤩', '🤪', '😴', '🥵', '🥶',
  '🤯', '😱', '😭', '😤', '💀', '👻', '👽', '🤖', '💩', '🦸'
]

export const AVATARS_NORMAL = [
  '🍌', '😎', '🦥', '🦊', '🐱', '🐶', '🦉', '🐼', '🐨', '🦁',
  '🐯', '🐸', '🐵', '🐷', '🐮', '🐧', '🦆', '🦄', '🐙', '🦈',
  '🐳', '🦖', '🐲', '🦋', '🐢', '🦔', '🦦', '🦙', '🐝', '🦀',
  '🍕', '🍔', '🍟', '🍣', '🍜', '🍝', '🌮', '🥐', '🍩', '🍪',
  '🍫', '🍦', '🥑', '🌶️', '☕', '🧋', '🍺', '🍻', '🍷', '🥂',
  '🍸', '🍹', '🍾', '🍿', '💻', '📱', '🎧', '🔋', '🪫', '💸',
  '💰', '💳', '📈', '📉', '🧠', '💡', '⏰', '🚨', '🎮', '🕹️',
  '🎲', '🎸', '🎬', '📚', '🎨', '🏋️', '🏃', '🧘', '🚴', '⚽',
  '🏀', '🎾', '🏄', '✈️', '🚀', '🚗', '🏖️', '🏝️', '🏠', '🛋️',
  '🛁', '🛏️', '🥳', '🤩', '😇', '😏', '🙄', '😴', '🥱', '🥴',
  '🤧', '🥵', '🥶', '🤯', '😱', '😭', '😤', '🤬', '💀', '👻',
  '👽', '🤖', '💩', '🤡', '🦸', '🧙', '👑', '🔥', '✨', '🎉'
]

export const SPACE_META_BY_MODE: Record<string, any> = {
  scout: {
    coca: { icon: '🏛️', label: 'Co.Ca.', desc: 'Comunità Capi', badge: 'bg-amber-200 text-[#2C1E14]' },
    staff: { icon: '⚜️', label: 'Staff', desc: 'L/C, E/G, R/S o CG', badge: 'bg-emerald-200 text-[#2C1E14]' },
    altro: { icon: '🏕️', label: 'Altro', desc: 'Gruppo / Extra', badge: 'bg-sky-200 text-[#2C1E14]' },
  },
  normal: {
    coca: { icon: '💼', label: 'Lavoro', desc: 'Team & Progetti', badge: 'bg-amber-200 text-[#2C1E14]' },
    staff: { icon: '🍻', label: 'Amici', desc: 'Uscite, Viaggi, Cene', badge: 'bg-emerald-200 text-[#2C1E14]' },
    altro: { icon: '🏠', label: 'Casa', desc: 'Famiglia & Coinquilini', badge: 'bg-sky-200 text-[#2C1E14]' },
  },
}

export const DAILY_PRESETS = [
  { bananas: 5, emoji: '💀', label: 'A secco', mood: 'dead', energy: 'low' },
  { bananas: 10, emoji: '🪫', label: 'Scarico', mood: 'crying', energy: 'low' },
  { bananas: 16, emoji: '🙂', label: 'Normale', mood: 'happy', energy: 'normal' },
  { bananas: 22, emoji: '😎', label: 'Carico', mood: 'smug', energy: 'normal' },
  { bananas: 28, emoji: '⚡', label: 'Super!', mood: 'zen', energy: 'high' },
]

export const getScleroAreas = (isScout: boolean) => [
  { emoji: '📚', label: 'Sessione esami', bananas: 6 },
  { emoji: '🔥', label: 'Fuoco al lavoro', bananas: 5 },
  { emoji: '📦', label: 'Trasloco / Casa', bananas: 7 },
  { emoji: '🤧', label: isScout ? 'Influenza bivacco' : 'Influenza', bananas: 5 },
  { emoji: '🎓', label: 'Tesi / Scadenza', bananas: 6 },
  { emoji: '😭', label: 'Dramma cuore', bananas: 4 },
  { emoji: '🚗', label: 'Auto dal meccanico', bananas: 3 },
  { emoji: '🍽️', label: 'Pranzi parenti', bananas: 4 },
  { emoji: '🦉', label: 'Insonnia cronica', bananas: 5 },
  { emoji: '💻', label: 'PC / Wi-Fi KO', bananas: 3 },
  { emoji: '💸', label: isScout ? 'Burocrazia' : 'Bollette & Buro', bananas: 4 },
  { emoji: '🌧️', label: 'Sclero generico', bananas: 4 },
]

export const getChillMoments = (isScout: boolean) => [
  { emoji: '🌴', label: 'Weekend libero', bonus: 3 },
  { emoji: '😴', label: '9h di sonno', bonus: 3 },
  { emoji: '🍕', label: 'Pizza & divano', bonus: 2 },
  { emoji: '🏖️', label: 'Ferie / Vacanza', bonus: 5 },
  { emoji: '🔕', label: isScout ? 'Zero riunioni' : 'Call annullata', bonus: 2 },
  { emoji: '☕', label: 'Caffè tattico', bonus: 1 },
  { emoji: '🎧', label: 'Giro zen', bonus: 2 },
  { emoji: '🛁', label: isScout ? 'Doccia calda' : 'Zero notifiche', bonus: 2 },
]

export const ENERGY_MOD: Record<string, { mult: number }> = {
  low: { mult: 0.75 },
  normal: { mult: 1.0 },
  high: { mult: 1.15 },
}

export function getEffectiveCapacity(baseCap: number, energyLevel: string) {
  const mult = ENERGY_MOD[energyLevel]?.mult ?? 1
  return Math.max(4, Math.round(baseCap * mult))
}

export function getMoodForBananas(count: number) {
  if (count <= 5) return 'dead'
  if (count <= 11) return 'crying'
  if (count <= 19) return 'happy'
  if (count <= 25) return 'smug'
  return 'zen'
}

export function getRemainingStatus(remaining: number, effCap: number) {
  const pctLeft = effCap > 0 ? Math.round((remaining / effCap) * 100) : 0
  if (remaining <= 0) {
    return {
      key: 'empty',
      mood: 'dead',
      pctLeft: 0,
      label: 'A Secco / Sclero 💀',
      quote: 'ZERO banane rimaste! Non prendere altri impegni o finisci sulla buccia!',
      bg: 'bg-rose-100',
      text: 'text-rose-950',
      bar: 'bg-rose-500',
    }
  }
  if (pctLeft <= 28) {
    return {
      key: 'low',
      mood: 'sweating',
      pctLeft,
      label: 'A Riserva 🥵',
      quote: 'Ti restano pochissime banane. Difendile con le unghie e passa qualcosa!',
      bg: 'bg-orange-100',
      text: 'text-orange-950',
      bar: 'bg-orange-400',
    }
  }
  if (pctLeft <= 65) {
    return {
      key: 'mid',
      mood: 'happy',
      pctLeft,
      label: 'Voglia Giusta 😎',
      quote: 'Buona riserva di banane! Reggi il passo senza farti venire lo sclero.',
      bg: 'bg-amber-100',
      text: 'text-amber-950',
      bar: 'bg-amber-400',
    }
  }
  return {
    key: 'full',
    mood: 'zen',
    pctLeft: Math.min(100, pctLeft),
    label: 'Casco Pieno 🌴',
    quote: 'Pieno di banane e zero sclero! Potresti quasi adottare un impegno orfano… quasi.',
    bg: 'bg-emerald-100',
    text: 'text-emerald-950',
    bar: 'bg-emerald-500',
  }
}
