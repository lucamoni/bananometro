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

export const SARCASTIC_TIPS_SCOUT = [
  { mood: 'sarcastic', text: 'Una riunione di Co.Ca. che finisce prima delle 23:30? Sì, e io sono un ananas. 🍍' },
  { mood: 'judging', text: 'Se nessuno prende la cambusa entro venerdì, si cena con pigne e muschio. 🌲' },
  { mood: 'smug', text: 'Hai già detto "sì lo faccio io" prima di controllare quante banane avevi, vero? 😏' },
  { mood: 'crying', text: '47 messaggi non letti sul gruppo Staff… e 44 sono vocali da 4 minuti. 😭' },
  { mood: 'sarcastic', text: 'Ricorda: dire "no, sono a secco di banane" è un atto di eroismo scout. 🦸' },
  { mood: 'dead', text: 'Tra lavoro, Staff e Co.Ca. hai più schede aperte nel cervello che su Chrome. 💀' },
  { mood: 'judging', text: 'Occhio agli impegni orfani: se li fissi troppo a lungo diventano magicamente tuoi. 👀' },
  { mood: 'zen', text: 'Respirone profondo. Il mondo non esplode se mandi quel messaggio domani mattina. 🧘' },
  { mood: 'smug', text: 'Tranquillo: la Co.Ca. non vede i tuoi impegni di Staff, vede solo che hai già poche banane! 🔒' },
  { mood: 'sarcastic', text: 'Certo, "è una cosina da 5 minuti" — famose ultime parole prima delle 2 di notte. ⏰' },
  { mood: 'panicking', text: 'Controlla subito dove hai messo il fazzolettone! No, non è nello zaino! 😱' },
  { mood: 'crying', text: 'Quando finiscono le banane, restano solo le bucce su cui scivolare. 🍌' },
  { mood: 'party', text: 'Ogni impegno smaltito vale +10 punti karma e -1 ora di riunione! (forse) 🎉' },
  { mood: 'judging', text: 'Hai fatto il Check-in Banane di oggi? No? E allora come fa a salire la media del mese?! 😤' },
  { mood: 'sarcastic', text: 'Il volontariato si fa con le banane che AVANZANO, non vendendo un rene. 🫀' },
  { mood: 'zen', text: 'Se oggi hai zero voglia, va benissimo così. Fai il bradipo senza sensi di colpa. 🦥' },
  { mood: 'smug', text: 'Passare un impegno a un capo pieno di banane non è pigrizia, è gioco di squadra! 🤝' },
  { mood: 'dead', text: 'Burocrazia campo estivo: il boss finale che ti ciuccia 5 banane solo a nominarlo. 📑' },
  { mood: 'sarcastic', text: '"Dai ci troviamo un attimo su Meet" — durata stimata: 2 ore e 40 minuti. 💻' },
  { mood: 'happy', text: 'Comunque sei un gran Capo, anche quando vorresti scappare in un eremo senza Wi-Fi! 🏔️' },
  { mood: 'panicking', text: 'Qualcuno ha prenotato il pullman?! Dimmi che non è ancora tra gli Orfani!! 🚌' },
  { mood: 'judging', text: 'Lo sai che puoi attivare lo Scudo Privacy così nessuno ti chiede perché sei in sclero? 🛡️' },
  { mood: 'crying', text: 'Vorrei abbracciarti ma sono una banana digitale. Prenditi una pizza! 🍕' },
  { mood: 'smug', text: 'Chi ha più banane libere in Co.Ca. oggi paga il caffè alla prossima riunione. ☕' },
  { mood: 'zen', text: 'Ogni tanto spegni le notifiche, metti lo Scudo ON e goditi il sentiero. 🌿' },
]

export const SARCASTIC_TIPS_NORMAL = [
  { mood: 'sarcastic', text: 'Questa call su Teams poteva tranquillamente essere una mail di due righe. 💻🙄' },
  { mood: 'judging', text: 'Organizzare una cena tra amici: 14 sondaggi su WhatsApp e alla fine si va nella solita pizzeria. 🍕' },
  { mood: 'smug', text: 'Hai già detto "dai ci penso io" prima di guardare il calendario, vero? Classico. 😏' },
  { mood: 'crying', text: '47 messaggi non letti sul gruppo "Weekend insieme" e nessuno che prenota niente. 😭' },
  { mood: 'sarcastic', text: 'Dire "stasera passo, sono a secco di banane" è legittima difesa sociale. 🛡️' },
  { mood: 'dead', text: 'Lunedì mattina: le tue banane sono ancora in ferie alle Maldive senza campo. 🌴💀' },
  { mood: 'judging', text: 'Quello nel gruppo che risponde sempre "per me è uguale" merita un malus di -3 banane. 😤' },
  { mood: 'zen', text: 'Respirone profondo. Il mondo non esplode se rispondi a quel messaggio domani mattina. 🧘' },
  { mood: 'smug', text: 'Tranquillo: i tuoi amici non vedono i tuoi scleri di lavoro, vedono solo che sei a riserva! 🔒' },
  { mood: 'sarcastic', text: 'Certo, "è una cosina veloce da 5 minuti" — famose ultime parole alle 18:55 di venerdì. ⏰' },
  { mood: 'panicking', text: 'Dimmi che non hai dimenticato il regalo di compleanno di stasera!! 😱🎁' },
  { mood: 'crying', text: 'Fare l’adulto responsabile costa almeno 5 banane al giorno solo per pagare le bollette. 💸' },
  { mood: 'party', text: 'Ogni sbatti smaltito vale +10 punti karma e zero sensi di colpa sul divano! 🎉' },
  { mood: 'judging', text: 'Hai fatto il Check-in Banane di oggi? O vuoi arrivare a venerdì con l’encefalogramma piatto?! 😤' },
  { mood: 'sarcastic', text: 'La tua energia non è illimitata come i giga dell’offerta telefonica. Usala bene. 🔋' },
  { mood: 'zen', text: 'Se oggi hai zero voglia di vedere gente, fai il bradipo sul divano senza giustificarti. 🦥' },
  { mood: 'smug', text: 'Passare una commissione a chi ha il casco pieno di banane non è pigrizia, è intelligenza! 🤝' },
  { mood: 'dead', text: 'SPID, password scaduta e sito che crasha: combo letale da -6 banane istantanee. 💻💥' },
  { mood: 'sarcastic', text: '"Dai ci sentiamo 5 minuti al telefono" — durata reale: 1 ora e 45 minuti. 📱' },
  { mood: 'happy', text: 'Comunque te la stai cavando alla grande, anche con mille incastri tra lavoro e vita! ✨' },
  { mood: 'panicking', text: 'Il frigo è vuoto e sono già le 20:30! Chi salva la cena stasera?! 🍝' },
  { mood: 'judging', text: 'Attiva lo Scudo Privacy: non devi spiegare a nessuno perché oggi hai le batterie a terra. 🛡️' },
  { mood: 'crying', text: 'Vorrei offrirti un aperitivo ma sono una banana sullo schermo. Ordina sushi! 🍣' },
  { mood: 'smug', text: 'Chi ha più banane libere nel gruppo oggi offre il primo giro stasera. 🍻' },
  { mood: 'zen', text: 'Metti il telefono in "Non disturbare" e goditi un po’ di sano silenzio. 🌿' },
]

export const ANNOYED_POKES = [
  { mood: 'judging', text: 'Oh, ma la smetti di punzecchiarmi?! Non sono un antistress! 😤' },
  { mood: 'sarcastic', text: 'Se cliccassi "Fatto" quanto clicchi me, avresti già finito tutto fino a dicembre. 🙄' },
  { mood: 'panicking', text: 'BASTAAA mi gira la buccia!! 😵‍💫🍌' },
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
