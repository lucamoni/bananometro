import React, { useState, useEffect, useMemo, useCallback } from 'react'
import {
  Plus, Shield, ShieldOff, Users, CheckCircle2, Flame,
  Share2, Copy, Check, ArrowRightLeft, Trash2, LogOut, Calendar,
  BatteryLow, BatteryMedium, BatteryFull, Compass, ScrollText,
  Heart, Trophy, ChevronDown, ChevronUp, X, Loader2, FolderPlus,
  Bell, BellRing, Sparkles, HelpCircle, Lock, BarChart3, Sun, Eye, EyeOff
} from 'lucide-react'
import { supabase } from './supabaseClient'

// ==========================================
// COSTANTI, EMOJI & TIPS PER AMBIENTE
// ==========================================
const AVATARS_SCOUT = [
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

const AVATARS_NORMAL = [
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

const SPACE_META_BY_MODE = {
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

const DAILY_PRESETS = [
  { bananas: 5, emoji: '💀', label: 'A secco', mood: 'dead', energy: 'low' },
  { bananas: 10, emoji: '🪫', label: 'Scarico', mood: 'crying', energy: 'low' },
  { bananas: 16, emoji: '🙂', label: 'Normale', mood: 'happy', energy: 'normal' },
  { bananas: 22, emoji: '😎', label: 'Carico', mood: 'smug', energy: 'normal' },
  { bananas: 28, emoji: '⚡', label: 'Super!', mood: 'zen', energy: 'high' },
]

const getScleroAreas = (isScout) => [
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

const getChillMoments = (isScout) => [
  { emoji: '🌴', label: 'Weekend libero', bonus: 3 },
  { emoji: '😴', label: '9h di sonno', bonus: 3 },
  { emoji: '🍕', label: 'Pizza & divano', bonus: 2 },
  { emoji: '🏖️', label: 'Ferie / Vacanza', bonus: 5 },
  { emoji: '🔕', label: isScout ? 'Zero riunioni' : 'Call annullata', bonus: 2 },
  { emoji: '☕', label: 'Caffè tattico', bonus: 1 },
  { emoji: '🎧', label: 'Giro zen', bonus: 2 },
  { emoji: '🛁', label: isScout ? 'Doccia calda' : 'Zero notifiche', bonus: 2 },
]

const SARCASTIC_TIPS_SCOUT = [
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

const SARCASTIC_TIPS_NORMAL = [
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

const ANNOYED_POKES = [
  { mood: 'judging', text: 'Oh, ma la smetti di punzecchiarmi?! Non sono un antistress! 😤' },
  { mood: 'sarcastic', text: 'Se cliccassi "Fatto" quanto clicchi me, avresti già finito tutto fino a dicembre. 🙄' },
  { mood: 'panicking', text: 'BASTAAA mi gira la buccia!! 😵‍💫🍌' },
]

const ENERGY_MOD = {
  low: { label: 'Batteria a Terra 🪫', mult: 0.75, icon: BatteryLow, color: 'bg-rose-100 text-rose-950', desc: '-25% banane' },
  normal: { label: 'Ritmo Giusto 🚶', mult: 1.0, icon: BatteryMedium, color: 'bg-[#FFD43B] text-[#2C1E14]', desc: '100% banane' },
  high: { label: 'Carico a Molla! ⚡', mult: 1.15, icon: BatteryFull, color: 'bg-emerald-200 text-emerald-950', desc: '+15% banane' },
}

function getEffectiveCapacity(baseCap, energyLevel) {
  const mult = ENERGY_MOD[energyLevel]?.mult ?? 1
  return Math.max(4, Math.round(baseCap * mult))
}

function getMoodForBananas(count) {
  if (count <= 5) return 'dead'
  if (count <= 11) return 'crying'
  if (count <= 19) return 'happy'
  if (count <= 25) return 'smug'
  return 'zen'
}

function getRemainingStatus(remaining, effCap) {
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

// ==========================================
// MASCOTTE BANANA POU
// ==========================================
function BananaMascot({ mood = 'happy', mode = 'scout', size = 84, onPoke, poked = false }) {
  const animClass = poked
    ? 'anim-poke'
    : mood === 'panicking' || mood === 'dead'
      ? 'anim-panic'
      : 'anim-float'

  const bgCircle = {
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
  }[mood] || '#EBFBEE'

  return (
    <button
      type="button"
      onClick={onPoke}
      title="Toccami per una perla di saggezza!"
      className={`shrink-0 focus:outline-none cursor-pointer select-none touch-manipulation ${animClass}`}
    >
      <svg width={size} height={size} viewBox="0 0 140 140" className="drop-shadow-[2px_4px_0px_#2C1E14]">
        <circle cx="70" cy="70" r="56" fill={bgCircle} stroke="#2C1E14" strokeWidth="4.5" />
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

function EmojiConfetti({ emojis }) {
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

// ==========================================
// POPUP CHECK-IN GIORNALIERO BANANE + MEDIA DEL MESE
// ==========================================
function DailyCheckinModal({ initialBananas, checkins, mode = 'scout', onSave, onClose }) {
  const [bananas, setBananas] = useState(initialBananas || 16)
  const [saving, setSaving] = useState(false)

  const todayStr = new Date().toISOString().slice(0, 10)
  const monthPrefix = todayStr.slice(0, 7)

  const monthlyStats = useMemo(() => {
    const otherDays = checkins.filter(
      (c) => c.checkin_date.startsWith(monthPrefix) && c.checkin_date !== todayStr
    )
    const allValues = [...otherDays.map((c) => c.bananas_today), bananas]
    const avg = (allValues.reduce((s, v) => s + v, 0) / allValues.length).toFixed(1)
    return { avg, daysCount: allValues.length }
  }, [checkins, monthPrefix, todayStr, bananas])

  const last7Days = useMemo(() => {
    const days = []
    const dayLetters = ['D', 'L', 'M', 'M', 'G', 'V', 'S']
    for (let i = 6; i >= 0; i--) {
      const d = new Date()
      d.setDate(d.getDate() - i)
      const iso = d.toISOString().slice(0, 10)
      const found = checkins.find((c) => c.checkin_date === iso)
      const val = iso === todayStr ? bananas : (found?.bananas_today ?? null)
      days.push({
        iso,
        letter: dayLetters[d.getDay()],
        val,
        isToday: iso === todayStr,
      })
    }
    return days
  }, [checkins, todayStr, bananas])

  const mood = getMoodForBananas(bananas)

  const handleConfirm = async () => {
    setSaving(true)
    await onSave(bananas, mood)
    setSaving(false)
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-end sm:items-center justify-center p-3 sm:p-4">
      <div className="w-full max-w-md bg-white border-[3px] border-[#2C1E14] rounded-3xl p-4 sm:p-5 pb-[max(1.15rem,env(safe-area-inset-bottom))] shadow-[6px_6px_0_#2C1E14] max-h-[88dvh] overflow-y-auto overscroll-contain space-y-3">
        <div className="flex items-center justify-between">
          <span
            className="px-3 py-1 rounded-xl bg-[#FFD43B] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] text-xs font-black flex items-center gap-1.5"
            style={{ fontFamily: "'Fredoka', sans-serif" }}
          >
            <Sun className="w-3.5 h-3.5" /> Check-in di Oggi
          </span>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl bg-[#F6EFE0] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation transition"
            title="Salta per ora"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-3 bg-[#FFF9EB] p-3 rounded-2xl border-2 border-[#2C1E14] shadow-[0_3px_0_#2C1E14]">
          <BananaMascot mood={mood} mode={mode} size={74} />
          <div>
            <h3 className="font-bold text-base sm:text-lg leading-tight" style={{ fontFamily: "'Fredoka', sans-serif" }}>
              Quante banane hai oggi? 🍌
            </h3>
            <p className="text-xs font-bold text-[#6E5643] mt-0.5">
              Scegli la tua riserva di voglia ed energia per oggi:
            </p>
          </div>
        </div>

        <div className="grid grid-cols-5 gap-1">
          {DAILY_PRESETS.map((p) => {
            const active = bananas === p.bananas
            return (
              <button
                key={p.bananas}
                type="button"
                onClick={() => setBananas(p.bananas)}
                className={`py-2 px-0.5 rounded-2xl border-2 border-[#2C1E14] text-center active:translate-y-0.5 touch-manipulation transition ${
                  active
                    ? 'bg-[#FFD43B] shadow-[0_3px_0_#2C1E14] -translate-y-0.5'
                    : 'bg-[#FFFDF7] shadow-[0_2px_0_#2C1E14]'
                }`}
              >
                <span className="text-lg block">{p.emoji}</span>
                <span className="text-xs font-black block mt-0.5" style={{ fontFamily: "'Fredoka', sans-serif" }}>
                  {p.bananas}🍌
                </span>
                <span className="text-[9px] font-extrabold text-[#6E5643] block leading-tight truncate">{p.label}</span>
              </button>
            )
          })}
        </div>

        <div className="flex items-center justify-center gap-4 bg-[#F6EFE0] py-2 px-4 rounded-2xl border-2 border-[#2C1E14] shadow-[0_3px_0_#2C1E14]">
          <button
            type="button"
            onClick={() => setBananas((b) => Math.max(0, b - 1))}
            className="w-10 h-10 rounded-xl bg-white border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation font-black text-xl transition"
          >
            -
          </button>
          <div className="text-center min-w-[110px]">
            <span className="text-2xl sm:text-3xl font-black" style={{ fontFamily: "'Fredoka', sans-serif" }}>
              {bananas} 🍌
            </span>
            <span className="block text-[10px] font-extrabold text-[#6E5643]">banane di partenza</span>
          </div>
          <button
            type="button"
            onClick={() => setBananas((b) => Math.min(40, b + 1))}
            className="w-10 h-10 rounded-xl bg-white border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation font-black text-xl transition"
          >
            +
          </button>
        </div>

        {/* MEDIA DEL MESE + STORICO 7 GIORNI */}
        <div className="bg-[#FFF9DB] border-2 border-[#2C1E14] rounded-2xl p-2.5 shadow-[0_3px_0_#2C1E14] space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-black text-[#2C1E14] flex items-center gap-1.5">
              <BarChart3 className="w-4 h-4 text-[#2C1E14]" /> Media del mese
            </span>
            <span
              className="px-2.5 py-0.5 rounded-xl bg-[#FFD43B] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] text-xs font-black text-[#2C1E14]"
              style={{ fontFamily: "'Fredoka', sans-serif" }}
            >
              {monthlyStats.avg} 🍌/g • {monthlyStats.daysCount}g
            </span>
          </div>
          <div className="grid grid-cols-7 gap-1">
            {last7Days.map((d) => (
              <div
                key={d.iso}
                className={`py-1 px-0.5 rounded-xl border-2 text-center ${
                  d.isToday
                    ? 'bg-[#FFD43B] border-[#2C1E14] shadow-[0_2px_0_#2C1E14] font-black text-[#2C1E14]'
                    : d.val !== null
                      ? 'bg-white border-[#2C1E14] shadow-[0_2px_0_#2C1E14] font-extrabold text-[#2C1E14]'
                      : 'bg-[#FFFDF7] border-[#D8CBB8] font-bold text-[#8A7361]'
                }`}
              >
                <span className="text-[10px] block">{d.letter}</span>
                <span className="text-[10px] block mt-0.5" style={{ fontFamily: "'Fredoka', sans-serif" }}>
                  {d.val !== null ? `${d.val}🍌` : '·'}
                </span>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          disabled={saving}
          onClick={handleConfirm}
          className="w-full py-3 rounded-2xl bg-emerald-300 hover:bg-emerald-400 active:translate-y-0.5 touch-manipulation border-[3px] border-[#2C1E14] shadow-[0_4px_0_#2C1E14] font-extrabold text-base flex items-center justify-center gap-2 transition"
          style={{ fontFamily: "'Fredoka', sans-serif" }}
        >
          {saving && <Loader2 className="w-4 h-4 animate-spin" />}
          Salva le mie {bananas} Banane 🍌
        </button>
      </div>
    </div>
  )
}

// ==========================================
// GUIDA & RECAP INTERATTIVO
// ==========================================
function GuideModal({ mode = 'scout', hasBothEnvs = false, onClose }) {
  const [step, setStep] = useState(0)
  const isScout = mode === 'scout'

  const slides = [
    {
      pill: '1. Banane',
      mood: 'smug',
      title: 'Check-in Giornaliero & Banane 🍌',
      subtitle: isScout
        ? 'Prima la vita vera, poi il servizio in Co.Ca. e Staff'
        : 'Prima la tua energia reale, poi lavoro, amici e casa',
      cards: [
        {
          emoji: '☀️',
          head: 'Check-in ogni giorno + Media del Mese',
          body: 'Ogni giorno imposti in 1 tap quante banane hai nel casco. L’app calcola la tua media mensile e ti manda il promemoria all’ora scelta.',
        },
        {
          emoji: '➖',
          head: 'Scleri e Impegni consumano banane',
          body: 'Ogni Area dello Sclero e ogni impegno scala banane (-1🍌 fino a -7🍌). Se arrivi a 0 o sotto, sei "A Secco 💀"!',
        },
        {
          emoji: '👆',
          head: 'Tocca la Banana!',
          body: isScout
            ? 'La mascotte stile Pou cambia faccia in base a come stai e ti spara perle sarcastico-scout.'
            : 'La mascotte stile Pou cambia faccia in base a come stai e ti spara frasi sarcastiche su lavoro, amici e casa.',
        },
      ],
    },
    {
      pill: '2. Gruppi',
      mood: 'judging',
      title: isScout ? '🏛️ Co.Ca. vs ⚜️ Staff vs 🏕️ Altro' : '💼 Lavoro vs 🍻 Amici vs 🏠 Casa',
      subtitle: 'Impegni separati o tutti insieme, ma saldo unico',
      cards: [
        {
          emoji: '🔒',
          head: 'Compartimenti stagni tra gruppi',
          body: isScout
            ? 'Gli impegni di una Staff NON vengono visti dalla Co.Ca. La Co.Ca. vede solo gli impegni di Co.Ca. e quante banane ti restano.'
            : 'Gli impegni del gruppo Lavoro NON vengono visti dal gruppo Amici (e viceversa). Ognuno vede solo le cose del suo gruppo!',
        },
        {
          emoji: '🌍',
          head: 'Vista Totale o Filtrata in "Impegni"',
          body: isScout
            ? 'Nella tab Impegni puoi vedere TUTTI i tuoi impegni insieme oppure filtrarli per Co.Ca., Staff o Altro!'
            : 'Nella tab Impegni puoi vedere TUTTI i tuoi impegni insieme oppure filtrarli per Lavoro, Amici o Casa!',
        },
        {
          emoji: '🛡️',
          head: 'Scudo Privacy su Vita Mia',
          body: 'Con lo Scudo attivo nessuno vede i motivi privati dei tuoi scleri personali, ma solo quante banane ti restano.',
        },
        ...(hasBothEnvs
          ? [{
              emoji: '🔄',
              head: 'Due Ambienti 100% Separati',
              body: 'Hai attivi sia l’Ambiente Scout sia Amici & Lavoro: passi da uno all’altro in alto senza mai mescolare i due mondi.',
            }]
          : []),
      ],
    },
    {
      pill: '3. Vita Mia',
      mood: 'zen',
      title: '❤️ Vita Mia & Passa Impegno 🤝',
      subtitle: 'Calibra te stesso prima di prendere impegni',
      cards: [
        {
          emoji: '🤯',
          head: 'Aree dello Sclero (consumano 🍌) & Momenti Tranquilli (aumentano le 🍌)',
          body: 'Segna esami, lavoro o traslochi per scalare banane, oppure clicca i Momenti Tranquilli per ricaricarti.',
        },
        {
          emoji: '🤝',
          head: 'Tasto "Passa" (Salva-vita!)',
          body: 'Stai per scivolare sulla buccia? Premi "Passa" su un impegno per girarlo a chi ha più banane libere nel gruppo.',
        },
        {
          emoji: '🏆',
          head: isScout ? 'Tab Co.Ca. / Gruppo & Banana d\'Oro' : 'Tab Gruppo & Banana d\'Oro',
          body: isScout
            ? 'Confronta le banane rimaste ai capi del gruppo e scopri chi vince il trofeo Banana d\'Oro per impegni completati.'
            : 'Confronta le banane rimaste ai membri del gruppo e scopri chi vince il trofeo Banana d\'Oro per cose completate.',
        },
      ],
    },
  ]

  const current = slides[step]

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-end sm:items-center justify-center p-3 sm:p-4">
      <div className="w-full max-w-md bg-white border-[3px] border-[#2C1E14] rounded-3xl p-4 sm:p-5 pb-[max(1.15rem,env(safe-area-inset-bottom))] shadow-[6px_6px_0_#2C1E14] max-h-[88dvh] overflow-y-auto overscroll-contain space-y-3">
        <div className="flex items-center justify-between">
          <span
            className="px-3 py-1 rounded-xl bg-[#FFD43B] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] text-xs font-black"
            style={{ fontFamily: "'Fredoka', sans-serif" }}
          >
            {isScout ? 'Manuale del Capo 📖' : 'Come Funziona 📖'}
          </span>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-[#F6EFE0] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation transition"
            title="Chiudi guida"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-1.5 bg-[#F6EFE0] p-1 rounded-2xl border-2 border-[#2C1E14]">
          {slides.map((s, idx) => (
            <button
              key={s.pill}
              type="button"
              onClick={() => setStep(idx)}
              className={`py-1.5 px-1 rounded-xl text-[11px] font-extrabold leading-tight touch-manipulation transition ${
                step === idx
                  ? 'bg-[#FFD43B] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] text-[#2C1E14]'
                  : 'text-[#6E5643]'
              }`}
            >
              {s.pill}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 bg-[#FFF9EB] p-3 rounded-2xl border-2 border-[#2C1E14] shadow-[0_3px_0_#2C1E14]">
          <BananaMascot mood={current.mood} mode={mode} size={68} />
          <div>
            <h3 className="font-bold text-base sm:text-lg leading-tight" style={{ fontFamily: "'Fredoka', sans-serif" }}>
              {current.title}
            </h3>
            <p className="text-xs font-bold text-[#6E5643] mt-0.5">{current.subtitle}</p>
          </div>
        </div>

        <div className="space-y-2">
          {current.cards.map((c) => (
            <div key={c.head} className="p-2.5 rounded-2xl bg-[#FFFDF7] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] flex gap-2.5">
              <span className="text-lg shrink-0">{c.emoji}</span>
              <div>
                <p className="text-xs font-black text-[#2C1E14]">{c.head}</p>
                <p className="text-xs font-bold text-[#6E5643] mt-0.5 leading-snug">{c.body}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between gap-2 pt-1">
          {step > 0 ? (
            <button
              type="button"
              onClick={() => setStep(step - 1)}
              className="px-4 py-2.5 rounded-2xl bg-[#F6EFE0] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation font-extrabold text-xs transition"
            >
              ← Indietro
            </button>
          ) : (
            <div />
          )}

          {step < slides.length - 1 ? (
            <button
              type="button"
              onClick={() => setStep(step + 1)}
              className="px-5 py-2.5 rounded-2xl bg-[#FFD43B] border-[3px] border-[#2C1E14] shadow-[0_3px_0_#2C1E14] active:translate-y-0.5 touch-manipulation font-extrabold text-sm transition"
              style={{ fontFamily: "'Fredoka', sans-serif" }}
            >
              Avanti →
            </button>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-2xl bg-emerald-300 border-[3px] border-[#2C1E14] shadow-[0_3px_0_#2C1E14] active:translate-y-0.5 touch-manipulation font-extrabold text-sm transition"
              style={{ fontFamily: "'Fredoka', sans-serif" }}
            >
              {isScout ? 'Ho capito, si parte! 🏕️' : 'Ho capito, partiamo! 🚀'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

// ==========================================
// BOX INSTALLAZIONE PWA (PER SCHERMATA ACCESSO)
// ==========================================
function PwaInstallCard() {
  const [deferredPrompt, setDeferredPrompt] = useState(null)
  const [isStandalone, setIsStandalone] = useState(false)
  const [platform, setPlatform] = useState(() => {
    if (typeof navigator !== 'undefined' && /iPad|iPhone|iPod/.test(navigator.userAgent)) {
      return 'ios'
    }
    return 'android'
  })

  useEffect(() => {
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true
    setIsStandalone(standalone)

    const handleBeforeInstall = (e) => {
      e.preventDefault()
      setDeferredPrompt(e)
    }
    window.addEventListener('beforeinstallprompt', handleBeforeInstall)
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstall)
  }, [])

  if (isStandalone) return null

  const handleDirectInstall = async () => {
    if (!deferredPrompt) return
    deferredPrompt.prompt()
    await deferredPrompt.userChoice
    setDeferredPrompt(null)
  }

  return (
    <div className="w-full bg-[#FFF9DB] border-[3px] border-[#2C1E14] rounded-3xl p-3.5 shadow-[5px_5px_0px_#2C1E14] space-y-2.5">
      <div className="flex items-center gap-2">
        <span className="w-8 h-8 rounded-xl bg-[#FFD43B] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] flex items-center justify-center text-base shrink-0">
          📲
        </span>
        <div>
          <h2 className="font-bold text-sm text-[#2C1E14] leading-tight" style={{ fontFamily: "'Fredoka', sans-serif" }}>
            Metti la Banana sulla Home! 🍌
          </h2>
          <p className="text-[11px] font-bold text-[#6E5643]">
            Si installa in 5 secondi, zero App Store
          </p>
        </div>
      </div>

      {deferredPrompt && (
        <button
          type="button"
          onClick={handleDirectInstall}
          className="w-full py-2.5 rounded-2xl bg-emerald-300 hover:bg-emerald-400 active:translate-y-0.5 touch-manipulation border-2 border-[#2C1E14] shadow-[0_3px_0_#2C1E14] font-extrabold text-xs text-[#2C1E14] flex items-center justify-center gap-1.5 transition"
          style={{ fontFamily: "'Fredoka', sans-serif" }}
        >
          Installa App ora in 1 tap 📲
        </button>
      )}

      <div className="grid grid-cols-2 gap-1.5 bg-white p-1 rounded-2xl border-2 border-[#2C1E14]">
        <button
          type="button"
          onClick={() => setPlatform('ios')}
          className={`py-1.5 rounded-xl text-xs font-extrabold touch-manipulation transition ${
            platform === 'ios'
              ? 'bg-[#FFD43B] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] text-[#2C1E14]'
              : 'text-[#6E5643]'
          }`}
        >
          🍎 iPhone (Safari)
        </button>
        <button
          type="button"
          onClick={() => setPlatform('android')}
          className={`py-1.5 rounded-xl text-xs font-extrabold touch-manipulation transition ${
            platform === 'android'
              ? 'bg-[#FFD43B] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] text-[#2C1E14]'
              : 'text-[#6E5643]'
          }`}
        >
          🤖 Android (Chrome)
        </button>
      </div>

      {platform === 'ios' ? (
        <div className="bg-white border-2 border-[#2C1E14] rounded-2xl p-2.5 shadow-[0_2px_0_#2C1E14] space-y-1 text-xs font-bold text-[#2C1E14]">
          <p className="flex items-start gap-1.5">
            <span className="px-1.5 py-0.5 rounded-lg bg-[#FFD43B] border border-[#2C1E14] font-black text-[10px] shrink-0">1</span>
            <span>Apri questo link in <b>Safari</b> (non dentro WhatsApp).</span>
          </p>
          <p className="flex items-start gap-1.5">
            <span className="px-1.5 py-0.5 rounded-lg bg-[#FFD43B] border border-[#2C1E14] font-black text-[10px] shrink-0">2</span>
            <span>Premi <b>Condividi</b> <Share2 className="w-3.5 h-3.5 inline mx-0.5" /> in basso e poi <b>Aggiungi alla schermata Home</b>.</span>
          </p>
        </div>
      ) : (
        <div className="bg-white border-2 border-[#2C1E14] rounded-2xl p-2.5 shadow-[0_2px_0_#2C1E14] space-y-1 text-xs font-bold text-[#2C1E14]">
          <p className="flex items-start gap-1.5">
            <span className="px-1.5 py-0.5 rounded-lg bg-[#FFD43B] border border-[#2C1E14] font-black text-[10px] shrink-0">1</span>
            <span>Apri questo link in <b>Chrome</b> (non dentro WhatsApp).</span>
          </p>
          <p className="flex items-start gap-1.5">
            <span className="px-1.5 py-0.5 rounded-lg bg-[#FFD43B] border border-[#2C1E14] font-black text-[10px] shrink-0">2</span>
            <span>Premi il <b>Menu (⋮)</b> in alto a destra e tocca <b>Installa app</b> (o <i>Aggiungi a schermata Home</i>).</span>
          </p>
        </div>
      )}
    </div>
  )
}

// ==========================================
// SCHERMATA DI LOGIN / REGISTRAZIONE
// ==========================================
function AuthScreen() {
  const [selectedMode, setSelectedMode] = useState(
    () => localStorage.getItem('bananometro_selected_mode') || 'normal'
  )
  const [mode, setMode] = useState('login') // 'login' | 'signup' | 'magic' | 'forgot'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [displayName, setDisplayName] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState(null)
  const [error, setError] = useState(null)

  const isScout = selectedMode === 'scout'

  const handleSelectAppMode = (newMode) => {
    setSelectedMode(newMode)
    localStorage.setItem('bananometro_selected_mode', newMode)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setMessage(null)

    try {
      if (mode === 'forgot') {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/?recovery=1`,
        })
        if (error) throw error
        setMessage('Ti abbiamo mandato una mail per reimpostare la password! Controlla la posta 🔑')
      } else if (mode === 'magic') {
        localStorage.setItem('bananometro_selected_mode', selectedMode)
        const { error } = await supabase.auth.signInWithOtp({
          email,
          options: {
            emailRedirectTo: window.location.origin,
            data: { app_mode: selectedMode },
          },
        })
        if (error) throw error
        setMessage('Ti abbiamo mandato un Magic Link via email! Apri la posta e clicca per entrare.')
      } else if (mode === 'signup') {
        localStorage.setItem('bananometro_selected_mode', selectedMode)
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: displayName.trim() || email.split('@')[0],
              app_mode: selectedMode,
            },
          },
        })
        if (error) throw error
        if (!data.session) {
          setMessage('Account creato! Controlla la tua email per confermare e accedere.')
        }
      } else {
        localStorage.removeItem('bananometro_selected_mode')
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw error
      }
    } catch (err) {
      setError(err.message || 'Qualcosa è andato storto.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="min-h-[100dvh] w-full overflow-x-hidden bg-[#FFF9EB] flex items-center justify-center px-3.5 py-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]"
      style={{
        fontFamily: "'Nunito', sans-serif",
        backgroundImage: 'radial-gradient(#E8DCC4 1.2px, transparent 1.2px)',
        backgroundSize: '20px 20px',
      }}
    >
      <div className="w-full max-w-md space-y-3.5">
        <div className="bg-white border-[3px] border-[#2C1E14] rounded-3xl p-4 sm:p-6 shadow-[5px_5px_0px_#2C1E14]">
          <div className="flex flex-col items-center text-center mb-3.5">
            <BananaMascot mood={isScout ? 'zen' : 'smug'} mode={selectedMode} size={82} />
            <h1 className="text-2xl sm:text-3xl font-bold text-[#2C1E14] mt-1.5" style={{ fontFamily: "'Fredoka', sans-serif" }}>
              Bananometro
            </h1>
            <p className="text-xs font-bold text-[#6E5643] mt-0.5">
              {isScout
                ? 'Co.Ca., Staff & Cambuse: quante banane hai? 🍌'
                : 'Lavoro, Amici & Casa: quante banane ti restano? 🍌'}
            </p>
          </div>

          <div className="mb-3.5">
            <p className="text-[11px] font-extrabold uppercase text-center text-[#6E5643] mb-1.5">
              Come vuoi usare Bananometro?
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleSelectAppMode('normal')}
                className={`p-2.5 rounded-2xl border-2 border-[#2C1E14] text-left active:translate-y-0.5 touch-manipulation transition ${
                  !isScout
                    ? 'bg-[#FFD43B] shadow-[0_3px_0_#2C1E14] -translate-y-0.5'
                    : 'bg-[#FFFDF7] shadow-[0_2px_0_#2C1E14] opacity-80 hover:opacity-100'
                }`}
              >
                <p className="text-xs font-black text-[#2C1E14]">😎 Persone Normali</p>
                <p className="text-[10px] font-bold text-[#5C4636] mt-0.5 leading-tight">
                  Lavoro, amici, casa & zero sbatti
                </p>
              </button>

              <button
                type="button"
                onClick={() => handleSelectAppMode('scout')}
                className={`p-2.5 rounded-2xl border-2 border-[#2C1E14] text-left active:translate-y-0.5 touch-manipulation transition ${
                  isScout
                    ? 'bg-[#FFD43B] shadow-[0_3px_0_#2C1E14] -translate-y-0.5'
                    : 'bg-[#FFFDF7] shadow-[0_2px_0_#2C1E14] opacity-80 hover:opacity-100'
                }`}
              >
                <p className="text-xs font-black text-[#2C1E14]">⚜️ Modalità Scout</p>
                <p className="text-[10px] font-bold text-[#5C4636] mt-0.5 leading-tight">
                  Co.Ca., Staff, cambuse e fazzolettone
                </p>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-1.5 bg-[#F6EFE0] p-1 rounded-2xl border-2 border-[#2C1E14] mb-3.5">
            {[
              { id: 'login', label: 'Accedi' },
              { id: 'signup', label: isScout ? 'Nuovo Capo' : 'Registrati' },
              { id: 'magic', label: 'Magic Link' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => { setMode(tab.id); setError(null); setMessage(null) }}
                className={`py-2 rounded-xl text-xs font-extrabold touch-manipulation transition ${
                  mode === tab.id || (tab.id === 'login' && mode === 'forgot')
                    ? 'bg-[#FFD43B] text-[#2C1E14] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14]'
                    : 'text-[#6E5643]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            {mode === 'signup' && (
              <div>
                <label className="block text-xs font-extrabold uppercase text-[#6E5643] mb-1">
                  {isScout ? 'Nome / Soprannome Scout' : 'Come ti chiami?'}
                </label>
                <input
                  type="text"
                  required
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder={isScout ? 'Es. Akela, Luca, Lupo...' : 'Es. Luca, Giulia, Il Boss...'}
                  className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#2C1E14] text-base font-bold bg-[#FFFDF7] focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-extrabold uppercase text-[#6E5643] mb-1">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={isScout ? 'capo@gruppo.it' : 'nome@email.it'}
                className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#2C1E14] text-base font-bold bg-[#FFFDF7] focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
            </div>

            {(mode === 'login' || mode === 'signup') && (
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-extrabold uppercase text-[#6E5643]">Password</label>
                  {mode === 'login' && (
                    <button
                      type="button"
                      onClick={() => { setMode('forgot'); setError(null); setMessage(null) }}
                      className="text-[11px] font-extrabold text-indigo-700 underline touch-manipulation"
                    >
                      Password dimenticata?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Almeno 6 caratteri"
                    className="w-full px-3.5 py-2.5 pr-12 rounded-xl border-2 border-[#2C1E14] text-base font-bold bg-[#FFFDF7] focus:outline-none focus:ring-2 focus:ring-amber-400"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className={`absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-lg border-2 border-[#2C1E14] touch-manipulation transition ${
                      showPassword ? 'bg-[#FFD43B]' : 'bg-[#F6EFE0]'
                    }`}
                    title={showPassword ? 'Nascondi password' : 'Mostra password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            )}

            {mode === 'forgot' && (
              <div className="flex justify-between items-center text-xs font-bold text-[#6E5643]">
                <span>Inserisci la tua email per ricevere il link di reset.</span>
                <button
                  type="button"
                  onClick={() => { setMode('login'); setError(null); setMessage(null) }}
                  className="font-extrabold text-[#2C1E14] underline shrink-0 ml-2 touch-manipulation"
                >
                  ← Torna al login
                </button>
              </div>
            )}

            {error && (
              <div className="p-3 rounded-xl bg-rose-100 border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] text-rose-950 text-xs font-extrabold">
                {error}
              </div>
            )}
            {message && (
              <div className="p-3 rounded-xl bg-emerald-100 border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] text-emerald-950 text-xs font-extrabold">
                {message}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-2xl bg-[#FFD43B] hover:bg-[#FCC419] active:translate-y-0.5 touch-manipulation border-[3px] border-[#2C1E14] shadow-[0_4px_0_#2C1E14] font-extrabold text-base text-[#2C1E14] flex items-center justify-center gap-2 transition disabled:opacity-60"
              style={{ fontFamily: "'Fredoka', sans-serif" }}
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              {mode === 'login'
                ? 'Entra nel Casco 🍌'
                : mode === 'signup'
                  ? 'Prendi le mie Banane 🍌'
                  : mode === 'forgot'
                    ? 'Invia Link Reset Password 🔑'
                    : 'Invia Magic Link ✨'}
            </button>
          </form>
        </div>

        <PwaInstallCard />
      </div>
    </div>
  )
}

// ==========================================
// SCHERMATA DEDICATA: REIMPOSTA PASSWORD
// ==========================================
function ResetPasswordScreen({ hasSession, initialError, onSuccess, onCancel }) {
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(initialError || null)

  useEffect(() => {
    if (initialError) setError(initialError)
  }, [initialError])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    if (newPassword.length < 6) {
      setError('La password deve avere almeno 6 caratteri.')
      return
    }
    if (newPassword !== confirmPassword) {
      setError('Le due password non coincidono.')
      return
    }
    setSaving(true)
    const { error } = await supabase.auth.updateUser({ password: newPassword })
    setSaving(false)
    if (error) {
      setError(error.message || 'Impossibile aggiornare la password. Richiedi un nuovo link.')
    } else {
      onSuccess()
    }
  }

  return (
    <div
      className="min-h-[100dvh] w-full overflow-x-hidden bg-[#FFF9EB] flex items-center justify-center px-3.5 py-6"
      style={{
        fontFamily: "'Nunito', sans-serif",
        backgroundImage: 'radial-gradient(#E8DCC4 1.2px, transparent 1.2px)',
        backgroundSize: '20px 20px',
      }}
    >
      <div className="w-full max-w-md bg-white border-[3px] border-[#2C1E14] rounded-3xl p-5 sm:p-6 shadow-[6px_6px_0px_#2C1E14] space-y-4">
        <div className="flex flex-col items-center text-center">
          <BananaMascot mood="smug" mode="normal" size={84} />
          <span
            className="mt-2 px-3 py-1 rounded-full bg-[#FFD43B] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] text-xs font-black"
            style={{ fontFamily: "'Fredoka', sans-serif" }}
          >
            Sicurezza Casco 🔑
          </span>
          <h1 className="text-2xl font-bold text-[#2C1E14] mt-2" style={{ fontFamily: "'Fredoka', sans-serif" }}>
            Imposta la Nuova Password
          </h1>
          <p className="text-xs font-bold text-[#6E5643] mt-1">
            Scegli una nuova password per entrare subito su Bananometro:
          </p>
        </div>

        {!hasSession && !error ? (
          <div className="py-6 flex flex-col items-center gap-2 text-xs font-extrabold text-[#6E5643]">
            <Loader2 className="w-7 h-7 animate-spin text-[#2C1E14]" />
            <span>Verifica del link di sicurezza in corso...</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="block text-xs font-extrabold uppercase text-[#6E5643] mb-1">
                Nuova Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={6}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Almeno 6 caratteri"
                  className="w-full px-3.5 py-2.5 pr-12 rounded-xl border-2 border-[#2C1E14] text-base font-bold bg-[#FFFDF7] focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className={`absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-lg border-2 border-[#2C1E14] touch-manipulation transition ${
                    showPassword ? 'bg-[#FFD43B]' : 'bg-[#F6EFE0]'
                  }`}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-extrabold uppercase text-[#6E5643] mb-1">
                Conferma Nuova Password
              </label>
              <input
                type={showPassword ? 'text' : 'password'}
                required
                minLength={6}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Ripeti la nuova password"
                className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#2C1E14] text-base font-bold bg-[#FFFDF7] focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-rose-100 border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] text-rose-950 text-xs font-extrabold">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={saving || !hasSession}
              className="w-full py-3 rounded-2xl bg-emerald-300 hover:bg-emerald-400 active:translate-y-0.5 touch-manipulation border-[3px] border-[#2C1E14] shadow-[0_4px_0_#2C1E14] font-extrabold text-base text-[#2C1E14] flex items-center justify-center gap-2 transition disabled:opacity-50"
              style={{ fontFamily: "'Fredoka', sans-serif" }}
            >
              {saving && <Loader2 className="w-4 h-4 animate-spin" />}
              Salva ed Entra nel Casco ✅
            </button>

            <button
              type="button"
              onClick={onCancel}
              className="w-full py-2 text-xs font-extrabold text-[#6E5643] underline touch-manipulation"
            >
              ← Torna alla schermata di accesso
            </button>
          </form>
        )}
      </div>
    </div>
  )
}

// ==========================================
// APPLICAZIONE PRINCIPALE
// ==========================================
export default function BananometroApp() {
  const [session, setSession] = useState(null)
  const [authReady, setAuthReady] = useState(false)

  // Dati reali da Supabase
  const [profile, setProfile] = useState(null)
  const [personalLoads, setPersonalLoads] = useState([])
  const [dailyCheckins, setDailyCheckins] = useState([])
  const [staffs, setStaffs] = useState([])
  const [activeStaffId, setActiveStaffId] = useState(null)
  const [members, setMembers] = useState([])
  const [envMembers, setEnvMembers] = useState([])
  const [events, setEvents] = useState([])
  const [allTasks, setAllTasks] = useState([])
  const [loadingData, setLoadingData] = useState(false)

  // Ambienti sbloccati manualmente dall'utente
  const [unlockedModes, setUnlockedModes] = useState([])

  // UI, Reazioni Pou & Notifiche
  const [activeTab, setActiveTab] = useState('campo')
  const [taskFilter, setTaskFilter] = useState('mine')
  const [spaceTypeFilter, setSpaceTypeFilter] = useState('all')
  const [expandedTaskId, setExpandedTaskId] = useState(null)
  const [toast, setToast] = useState(null)
  const [poked, setPoked] = useState(false)
  const [pokeStreak, setPokeStreak] = useState(0)
  const [reaction, setReaction] = useState(null)
  const [confettiEmojis, setConfettiEmojis] = useState(null)
  const [notifPermission, setNotifPermission] = useState(
    typeof Notification !== 'undefined' ? Notification.permission : 'unsupported'
  )

  // Modali
  const [showNewTask, setShowNewTask] = useState(false)
  const [showStaffModal, setShowStaffModal] = useState(false)
  const [showInviteModal, setShowInviteModal] = useState(false)
  const [passTask, setPassTask] = useState(null)
  const [showProfileModal, setShowProfileModal] = useState(false)
  const [showGuide, setShowGuide] = useState(false)
  const [showDailyCheckin, setShowDailyCheckin] = useState(false)

  // Recupero password e aggiornamento email
  const [isRecoveryFlow, setIsRecoveryFlow] = useState(() => {
    if (typeof window === 'undefined') return false
    const fullUrl = window.location.search + window.location.hash
    return fullUrl.includes('recovery=1') || fullUrl.includes('type=recovery')
  })
  const [recoveryError, setRecoveryError] = useState(null)
  const [newEmailValue, setNewEmailValue] = useState('')
  const [savingAuthUpdate, setSavingAuthUpdate] = useState(false)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const tokenHash = params.get('token_hash')
    const type = params.get('type')

    if (tokenHash && type === 'recovery') {
      setIsRecoveryFlow(true)
      supabase.auth.verifyOtp({ token_hash: tokenHash, type: 'recovery' }).then(({ data, error }) => {
        window.history.replaceState({}, '', window.location.pathname)
        if (error) {
          setRecoveryError('Questo link è scaduto o è già stato usato. Torna al login e chiedine uno nuovo.')
        } else if (data?.session) {
          setSession(data.session)
        }
        setAuthReady(true)
      })
    }
  }, [])

  const handleUpdateEmail = async () => {
    const trimmed = newEmailValue.trim()
    if (!trimmed || trimmed === session?.user?.email) return
    setSavingAuthUpdate(true)
    const { error } = await supabase.auth.updateUser({ email: trimmed })
    setSavingAuthUpdate(false)
    if (error) {
      showToast(`Errore: ${error.message}`)
    } else {
      setNewEmailValue('')
      showToast('Controlla la nuova email per confermare il cambio! 📬')
    }
  }

  // Form states
  const [newStaffName, setNewStaffName] = useState('')
  const [newStaffType, setNewStaffType] = useState('coca')
  const [joinCode, setJoinCode] = useState('')
  const [customLoadLabel, setCustomLoadLabel] = useState('')
  const [customLoadBananas, setCustomLoadBananas] = useState(3)
  const [customLoadExpires, setCustomLoadExpires] = useState('')
  const [newSubtaskTitle, setNewSubtaskTitle] = useState('')
  const [copiedCode, setCopiedCode] = useState(false)

  const [taskForm, setTaskForm] = useState({
    staff_id: '',
    title: '',
    bananas: 2,
    due_date: '',
    assignee_id: '',
    event_id: '',
    new_event_title: '',
  })

  useEffect(() => {
    if (!session?.user) return
    try {
      const saved = JSON.parse(localStorage.getItem(`bananometro_unlocked_${session.user.id}`) || '[]')
      if (Array.isArray(saved)) setUnlockedModes(saved)
    } catch {
      setUnlockedModes([])
    }
  }, [session])

  const unlockModeForUser = useCallback((modeToUnlock) => {
    if (!session?.user) return
    setUnlockedModes((prev) => {
      if (prev.includes(modeToUnlock)) return prev
      const next = [...prev, modeToUnlock]
      localStorage.setItem(`bananometro_unlocked_${session.user.id}`, JSON.stringify(next))
      return next
    })
  }, [session])

  const appMode = profile?.app_mode || localStorage.getItem('bananometro_selected_mode') || 'scout'
  const isScout = appMode === 'scout'
  const SPACE_META = SPACE_META_BY_MODE[appMode] || SPACE_META_BY_MODE.scout
  const AVATARS = isScout ? AVATARS_SCOUT : AVATARS_NORMAL
  const SCLERO_AREAS = useMemo(() => getScleroAreas(isScout), [isScout])
  const CHILL_MOMENTS = useMemo(() => getChillMoments(isScout), [isScout])
  const SARCASTIC_TIPS = isScout ? SARCASTIC_TIPS_SCOUT : SARCASTIC_TIPS_NORMAL

  const scoutStaffsCount = useMemo(
    () => staffs.filter((s) => (s.app_mode || 'normal') === 'scout').length,
    [staffs]
  )
  const normalStaffsCount = useMemo(
    () => staffs.filter((s) => (s.app_mode || 'normal') === 'normal').length,
    [staffs]
  )

  const hasScoutEnv = scoutStaffsCount > 0 || unlockedModes.includes('scout')
  const hasNormalEnv = normalStaffsCount > 0 || unlockedModes.includes('normal')
  const showEnvSwitcher = hasScoutEnv && hasNormalEnv

  const envStaffs = useMemo(
    () => staffs.filter((s) => (s.app_mode || 'normal') === appMode),
    [staffs, appMode]
  )
  const envStaffIds = useMemo(() => new Set(envStaffs.map((s) => s.id)), [envStaffs])

  const envTasks = useMemo(
    () => allTasks.filter((t) => envStaffIds.has(t.staff_id)),
    [allTasks, envStaffIds]
  )
  const envEvents = useMemo(
    () => events.filter((e) => envStaffIds.has(e.staff_id)),
    [events, envStaffIds]
  )

  const todayStr = new Date().toISOString().slice(0, 10)
  const todayCheckin = useMemo(
    () => dailyCheckins.find((c) => c.checkin_date === todayStr) || null,
    [dailyCheckins, todayStr]
  )

  const monthlyAverage = useMemo(() => {
    const monthPrefix = todayStr.slice(0, 7)
    const monthRows = dailyCheckins.filter((c) => c.checkin_date.startsWith(monthPrefix))
    if (monthRows.length === 0) return null
    const sum = monthRows.reduce((acc, r) => acc + r.bananas_today, 0)
    return (sum / monthRows.length).toFixed(1)
  }, [dailyCheckins, todayStr])

  const showToast = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(null), 3000)
  }

  const triggerConfetti = (set) => {
    const defaultSet = isScout
      ? ['🍌', '🎉', '✨', '🏕️', '🍌', '🔥', '⭐', '🍌', '🌲', '🙌']
      : ['🍌', '🎉', '✨', '🥳', '🍌', '🔥', '⭐', '🍌', '🍻', '🙌']
    setConfettiEmojis(set || defaultSet)
    setTimeout(() => setConfettiEmojis(null), 1900)
  }

  const setBananaReaction = (mood, text) => {
    setReaction({ mood, text })
    setPoked(true)
    setTimeout(() => setPoked(false), 500)
  }

  const pokeBanana = () => {
    const nextStreak = pokeStreak + 1
    setPokeStreak(nextStreak)
    if (nextStreak >= 5 && nextStreak % 3 === 2) {
      const annoyed = ANNOYED_POKES[Math.floor(Math.random() * ANNOYED_POKES.length)]
      setBananaReaction(annoyed.mood, annoyed.text)
    } else {
      const tip = SARCASTIC_TIPS[Math.floor(Math.random() * SARCASTIC_TIPS.length)]
      setBananaReaction(tip.mood, tip.text)
    }
  }

  const sendScoutNotification = useCallback(async (title, body) => {
    if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return
    try {
      if ('serviceWorker' in navigator) {
        const reg = await navigator.serviceWorker.getRegistration()
        if (reg && 'showNotification' in reg) {
          await reg.showNotification(title, {
            body,
            icon: '/logo.png',
            badge: '/logo.png',
            tag: 'bananometro-checkin',
            renotify: true,
          })
          return
        }
      }
    } catch {
      // Fallback alla notifica standard
    }
    const n = new Notification(title, { body, icon: '/logo.png' })
    n.onclick = () => {
      window.focus()
      setShowDailyCheckin(true)
    }
  }, [])

  const downloadDailyCalendarReminder = () => {
    const [hh, mm] = (profile?.daily_notif_time || '08:30').split(':')
    const now = new Date()
    const pad = (n) => String(n).padStart(2, '0')
    const datePart = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}`
    const startTime = `${datePart}T${pad(hh)}${pad(mm)}00`
    const endMin = Math.min(59, Number(mm) + 10)
    const endTime = `${datePart}T${pad(hh)}${pad(endMin)}00`

    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Bananometro//Checkin//IT',
      'BEGIN:VEVENT',
      `UID:bananometro-daily-${Date.now()}@bananometro`,
      `DTSTAMP:${datePart}T000000Z`,
      `DTSTART:${startTime}`,
      `DTEND:${endTime}`,
      'RRULE:FREQ=DAILY',
      'SUMMARY:🍌 Check-in Bananometro: quante banane hai oggi?',
      `DESCRIPTION:Apri Bananometro (${window.location.origin}) e segna le tue banane di oggi!`,
      'BEGIN:VALARM',
      'TRIGGER:-PT0M',
      'ACTION:DISPLAY',
      'DESCRIPTION:🍌 Check-in Bananometro!',
      'END:VALARM',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n')

    const dataUri = `data:text/calendar;charset=utf-8,${encodeURIComponent(icsContent)}`
    window.open(dataUri, '_blank')
    showToast('Apri e salva l’evento nel Calendario! 📅🔔')
  }

  const enableNotifications = async () => {
    if (typeof Notification === 'undefined') {
      showToast('Su iPhone aggiungi prima l’app alla Home per le notifiche 📲')
      return
    }
    const perm = await Notification.requestPermission()
    setNotifPermission(perm)
    if (perm === 'granted') {
      await sendScoutNotification(
        '🍌 Check-in Banane attivo!',
        `Ciao ${profile?.display_name || ''}! Ogni giorno alle ${profile?.daily_notif_time || '08:30'} ti chiederò quante banane hai.`
      )
      setBananaReaction('party', 'Notifiche attive! Ogni giorno ti ricorderò il check-in banane 🔔😏')
      showToast('Notifiche attivate! 🔔')
    } else {
      showToast('Notifiche bloccate nelle impostazioni del telefono')
    }
  }

  useEffect(() => {
    if (!session?.user || !profile) return
    const checkReminder = () => {
      if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return
      const notifTime = profile.daily_notif_time || '08:30'
      const notifKey = `bananometro_notified_${todayStr}_${notifTime}`
      if (localStorage.getItem(notifKey)) return

      const [hh, mm] = notifTime.split(':').map(Number)
      const now = new Date()
      if (now.getHours() > hh || (now.getHours() === hh && now.getMinutes() >= mm)) {
        localStorage.setItem(notifKey, 'true')
        sendScoutNotification(
          todayCheckin
            ? '🍌 Promemoria Bananometro!'
            : '🍌 Buongiorno! Quante banane hai oggi?',
          todayCheckin
            ? `Hai dichiarato ${todayCheckin.bananas_today}🍌 oggi. Controlla il tuo casco!`
            : 'Tocca qui per fare il check-in in 2 secondi e aggiornare la tua media del mese!'
        )
      }
    }
    checkReminder()
    const timer = setInterval(checkReminder, 10000)
    const onVisible = () => {
      if (document.visibilityState === 'visible') checkReminder()
    }
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [session, profile, todayCheckin, todayStr, sendScoutNotification])

  useEffect(() => {
    if (!session?.user || isRecoveryFlow || loadingData || !profile) return
    const seenGuide = localStorage.getItem('bananometro_guide_seen')
    if (!seenGuide) {
      setShowGuide(true)
      return
    }
    const skippedToday = localStorage.getItem(`bananometro_checkin_prompt_${todayStr}`)
    if (!todayCheckin && !skippedToday) {
      setShowDailyCheckin(true)
    }
  }, [session, isRecoveryFlow, loadingData, profile, todayCheckin, todayStr])

  const closeGuide = () => {
    localStorage.setItem('bananometro_guide_seen', 'true')
    setShowGuide(false)
    if (!todayCheckin) {
      setShowDailyCheckin(true)
    }
  }

  const closeDailyCheckin = () => {
    localStorage.setItem(`bananometro_checkin_prompt_${todayStr}`, 'true')
    setShowDailyCheckin(false)
  }

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const code = params.get('join')
    if (code) {
      localStorage.setItem('bananometro_pending_join', code.toUpperCase())
      setJoinCode(code.toUpperCase())
      window.history.replaceState({}, '', window.location.pathname)
    }
  }, [])

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      setAuthReady(true)
    })
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setSession(session)
      setAuthReady(true)
      if (event === 'PASSWORD_RECOVERY') {
        setIsRecoveryFlow(true)
      }
    })
    return () => subscription.unsubscribe()
  }, [])

  const fetchAllData = useCallback(async () => {
    if (!session?.user) return
    setLoadingData(true)
    const uid = session.user.id

    let joinedSpaceId = null
    const pendingJoin = localStorage.getItem('bananometro_pending_join')
    if (pendingJoin) {
      localStorage.removeItem('bananometro_pending_join')
      const { data: joinedId, error } = await supabase.rpc('join_staff_by_code', { p_code: pendingJoin })
      if (!error && joinedId) {
        joinedSpaceId = joinedId
        showToast('Sei entrato tramite invito! 🎉')
      }
    }

    const [
      { data: prof },
      { data: loads },
      { data: checkins },
      { data: myStaffs },
      { data: evs },
      { data: tks },
    ] = await Promise.all([
      supabase.from('profiles').select('*').eq('id', uid).single(),
      supabase.from('personal_loads').select('*').eq('user_id', uid).order('created_at', { ascending: false }),
      supabase.from('daily_checkins').select('*').eq('user_id', uid).order('checkin_date', { ascending: false }).limit(60),
      supabase.from('staffs').select('*').order('created_at', { ascending: true }),
      supabase.from('events').select('*').order('created_at', { ascending: true }),
      supabase.from('tasks').select('*, subtasks(*)').order('due_date', { ascending: true, nullsFirst: false }),
    ])

    const metaMode = session.user.user_metadata?.app_mode
    let resolvedMode = prof?.app_mode || (metaMode === 'scout' || metaMode === 'normal' ? metaMode : 'scout')
    const chosenAtLogin = localStorage.getItem('bananometro_selected_mode')
    if (joinedSpaceId && myStaffs) {
      const joinedSpace = myStaffs.find((s) => s.id === joinedSpaceId)
      if (joinedSpace?.app_mode) resolvedMode = joinedSpace.app_mode
    } else if (chosenAtLogin === 'scout' || chosenAtLogin === 'normal') {
      resolvedMode = chosenAtLogin
    }
    if (chosenAtLogin) localStorage.removeItem('bananometro_selected_mode')

    if (prof) {
      if (prof.app_mode !== resolvedMode) {
        setProfile({ ...prof, app_mode: resolvedMode })
        await supabase.from('profiles').update({ app_mode: resolvedMode }).eq('id', uid)
      } else {
        setProfile(prof)
      }
    }

    setPersonalLoads(loads || [])
    setDailyCheckins(checkins || [])
    setStaffs(myStaffs || [])
    setEvents(evs || [])
    setAllTasks(tks || [])

    const modeStaffs = (myStaffs || []).filter((s) => (s.app_mode || 'normal') === resolvedMode)
    if (joinedSpaceId) {
      setActiveStaffId(joinedSpaceId)
    } else {
      setActiveStaffId((prev) => {
        if (prev && modeStaffs.some((s) => s.id === prev)) return prev
        return modeStaffs[0]?.id || null
      })
    }

    setLoadingData(false)
  }, [session])

  useEffect(() => {
    if (session?.user) fetchAllData()
  }, [session, fetchAllData])

  useEffect(() => {
    if (envStaffs.length === 0) {
      if (activeStaffId !== null) setActiveStaffId(null)
    } else if (!envStaffs.some((s) => s.id === activeStaffId)) {
      setActiveStaffId(envStaffs[0].id)
    }
  }, [envStaffs, activeStaffId])

  useEffect(() => {
    if (!session?.user) return
    supabase.rpc('get_env_members', { p_app_mode: appMode }).then(({ data }) => {
      setEnvMembers(data || [])
    })
  }, [session, appMode, staffs])

  const fetchActiveSpaceOverview = useCallback(async (staffId) => {
    if (!staffId) {
      setMembers([])
      return
    }
    const { data: overview } = await supabase.rpc('get_staff_load_overview', { p_staff_id: staffId })
    setMembers(overview || [])
  }, [])

  useEffect(() => {
    if (activeStaffId) fetchActiveSpaceOverview(activeStaffId)
    else setMembers([])
  }, [activeStaffId, fetchActiveSpaceOverview])

  const activeStaff = envStaffs.find((s) => s.id === activeStaffId) || null
  const isCocaSpace = activeStaff?.space_type === 'coca'

  const activePersonalLoads = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10)
    return personalLoads.filter((l) => l.is_active && (!l.expires_at || l.expires_at >= today))
  }, [personalLoads])

  const myStats = useMemo(() => {
    const effCap = todayCheckin?.bananas_today ?? profile?.weekly_capacity ?? 18
    const baseLife = profile?.base_life_load ?? 6
    const extraLife = activePersonalLoads.reduce((sum, l) => sum + l.bananas, 0)
    const personalTaken = baseLife + extraLife

    const myOpenTasks = allTasks.filter((t) => t.assignee_id === session?.user?.id && t.status !== 'DONE')
    const totalAllEnvsTaken = myOpenTasks.reduce((s, t) => s + t.bananas, 0)

    const currentSpaceTaken = activeStaffId
      ? myOpenTasks.filter((t) => t.staff_id === activeStaffId).reduce((s, t) => s + t.bananas, 0)
      : 0

    const currentEnvTotalTaken = myOpenTasks
      .filter((t) => envStaffIds.has(t.staff_id))
      .reduce((s, t) => s + t.bananas, 0)

    const otherSpacesInEnvTaken = Math.max(0, currentEnvTotalTaken - currentSpaceTaken)
    const otherEnvTaken = Math.max(0, totalAllEnvsTaken - currentEnvTotalTaken)
    const remaining = effCap - personalTaken - totalAllEnvsTaken
    const status = getRemainingStatus(remaining, effCap)

    return {
      effCap, baseLife, extraLife,
      personalTaken, currentSpaceTaken, otherSpacesInEnvTaken, otherEnvTaken,
      remaining, status
    }
  }, [todayCheckin, profile, activePersonalLoads, allTasks, activeStaffId, envStaffIds, session])

  // ==========================================
  // AZIONI SUPABASE
  // ==========================================
  const syncTodayBananas = async (nextBananas, customMood = null) => {
    if (!session?.user || !profile) return
    const uid = session.user.id
    const clamped = Math.max(0, Math.min(40, Number(nextBananas)))
    const mood = customMood || getMoodForBananas(clamped)
    const energy = clamped <= 11 ? 'low' : clamped >= 26 ? 'high' : 'normal'

    setProfile((prev) => (prev ? { ...prev, weekly_capacity: clamped, energy_level: energy } : prev))
    setDailyCheckins((prev) => {
      const others = prev.filter((c) => c.checkin_date !== todayStr)
      return [{ user_id: uid, checkin_date: todayStr, bananas_today: clamped, mood }, ...others]
    })

    await Promise.all([
      supabase.from('daily_checkins').upsert(
        { user_id: uid, checkin_date: todayStr, bananas_today: clamped, mood },
        { onConflict: 'user_id,checkin_date' }
      ),
      supabase.from('profiles').update({ weekly_capacity: clamped, energy_level: energy }).eq('id', uid),
    ])

    if (activeStaffId) await fetchActiveSpaceOverview(activeStaffId)
  }

  const handleSaveDailyCheckin = async (bananasToday, mood) => {
    await syncTodayBananas(bananasToday, mood)
    localStorage.setItem(`bananometro_checkin_prompt_${todayStr}`, 'true')
    setShowDailyCheckin(false)
    setBananaReaction(mood, `Check-in salvato: oggi hai ${bananasToday}🍌 nel casco! Vediamo di farle durare 😏`)
    showToast(`Check-in di oggi salvato: ${bananasToday} 🍌!`)
  }

  const updateProfileField = async (patch) => {
    if (!profile) return
    setProfile({ ...profile, ...patch })
    await supabase.from('profiles').update(patch).eq('id', profile.id)
    if (activeStaffId) fetchActiveSpaceOverview(activeStaffId)
  }

  const switchAppMode = async (newMode) => {
    unlockModeForUser(appMode)
    unlockModeForUser(newMode)
    if (newMode === appMode) return
    setReaction(null)
    setSpaceTypeFilter('all')
    setExpandedTaskId(null)
    await updateProfileField({ app_mode: newMode })
    showToast(newMode === 'scout' ? 'Passato all’Ambiente Scout ⚜️' : 'Passato ad Amici & Lavoro 😎')
  }

  const addScleroArea = async (label, bananas, expires_at = null) => {
    if (!session?.user || !label.trim()) return
    const { error } = await supabase.from('personal_loads').insert({
      user_id: session.user.id,
      label: label.trim(),
      bananas: Number(bananas),
      expires_at: expires_at || null,
      is_active: true,
    })
    if (!error) {
      await fetchAllData()
      if (activeStaffId) await fetchActiveSpaceOverview(activeStaffId)
      setBananaReaction('crying', `Oof! "${label.trim()}" ti ha ciucciato -${bananas}🍌. Chiuditi sotto le coperte! 🛌`)
      showToast(`-${bananas} 🍌 prese da "${label.trim()}" 🤯`)
    }
  }

  const deleteScleroArea = async (id) => {
    await supabase.from('personal_loads').delete().eq('id', id)
    setPersonalLoads((prev) => prev.filter((l) => l.id !== id))
    if (activeStaffId) fetchActiveSpaceOverview(activeStaffId)
    setBananaReaction('zen', 'Sclero archiviato! Senti come tornano le banane?! 🌴✨')
    showToast('Sclero rimosso! Banane recuperate 🍃')
  }

  const applyChillMoment = async (moment) => {
    if (!profile) return
    const nextCap = Math.min(40, myStats.effCap + moment.bonus)
    await syncTodayBananas(nextCap, 'zen')
    triggerConfetti([moment.emoji, '🍌', '✨', '🌴', '🧘', moment.emoji, '💛', '🍌', '✨', '😌'])
    setBananaReaction('zen', `${moment.emoji} ${moment.label}! Ricaricate +${moment.bonus}🍌 di voglia di vivere!`)
    showToast(`+${moment.bonus} 🍌 ricaricate! ${moment.emoji}`)
  }

  const handleCreateStaff = async (e) => {
    e.preventDefault()
    if (!newStaffName.trim() || !session?.user) return
    const { data: createdId, error } = await supabase.rpc('create_space', {
      p_name: newStaffName.trim(),
      p_space_type: newStaffType,
      p_app_mode: appMode,
    })

    if (error) {
      showToast(`Errore: ${error.message}`)
      return
    }
    setNewStaffName('')
    setShowStaffModal(false)
    await fetchAllData()
    if (createdId) setActiveStaffId(createdId)
    setBananaReaction(
      'party',
      isScout
        ? 'Nuovo spazio Scout creato! Buona Caccia ⚜️'
        : 'Nuovo gruppo creato! Pronti a dividere gli sbatti 😎'
    )
    showToast('Spazio creato! 🎉')
  }

  const handleJoinStaff = async (e) => {
    e.preventDefault()
    if (!joinCode.trim()) return
    const { data: staffId, error } = await supabase.rpc('join_staff_by_code', { p_code: joinCode.trim() })
    if (error) {
      showToast('Codice non valido! Controllalo con il gruppo.')
      return
    }
    setJoinCode('')
    setShowStaffModal(false)
    await fetchAllData()
    const { data: joinedRow } = await supabase.from('staffs').select('app_mode').eq('id', staffId).single()
    if (joinedRow?.app_mode && joinedRow.app_mode !== appMode) {
      await updateProfileField({ app_mode: joinedRow.app_mode })
    }
    setActiveStaffId(staffId)
    showToast('Sei dentro! 🎉')
  }

  const openNewTaskModal = () => {
    setTaskForm({
      staff_id: activeStaffId || envStaffs[0]?.id || '',
      title: '',
      bananas: 2,
      due_date: '',
      assignee_id: '',
      event_id: '',
      new_event_title: '',
    })
    setShowNewTask(true)
  }

  const handleCreateTask = async (e) => {
    e.preventDefault()
    const targetStaffId = taskForm.staff_id || activeStaffId
    if (!taskForm.title.trim() || !targetStaffId) return
    let eventId = taskForm.event_id || null

    if (taskForm.new_event_title.trim()) {
      const { data: newEv } = await supabase
        .from('events')
        .insert({ staff_id: targetStaffId, title: taskForm.new_event_title.trim() })
        .select()
        .single()
      if (newEv) eventId = newEv.id
    }

    const { error } = await supabase.from('tasks').insert({
      staff_id: targetStaffId,
      event_id: eventId,
      title: taskForm.title.trim(),
      bananas: Number(taskForm.bananas),
      assignee_id: taskForm.assignee_id || null,
      due_date: taskForm.due_date || null,
      status: 'TODO',
      created_by: session.user.id,
    })

    if (!error) {
      setShowNewTask(false)
      await fetchAllData()
      if (activeStaffId) await fetchActiveSpaceOverview(activeStaffId)
      setBananaReaction('smug', 'Nuovo impegno piazzato! Vediamo chi sacrifica le sue banane 😏🍌')
      showToast('Nuovo impegno aggiunto! 🍌')
    }
  }

  const updateTask = async (taskId, patch, toastMsg) => {
    await supabase.from('tasks').update(patch).eq('id', taskId)
    await fetchAllData()
    if (activeStaffId) await fetchActiveSpaceOverview(activeStaffId)
    if (patch.status === 'DONE') {
      triggerConfetti()
      setBananaReaction('party', 'MIRACOLO! Impegno smaltito, ti sei ripreso le tue banane! 🎉🍌')
    } else if (patch.assignee_id === session?.user?.id) {
      setBananaReaction('smug', 'Eroe nazionale o masochista? Comunque rispetto massimo! 🫡🍌')
    }
    if (toastMsg) showToast(toastMsg)
  }

  const deleteTask = async (taskId) => {
    await supabase.from('tasks').delete().eq('id', taskId)
    await fetchAllData()
    if (activeStaffId) await fetchActiveSpaceOverview(activeStaffId)
    showToast('Impegno eliminato')
  }

  const toggleSubtask = async (subtask) => {
    await supabase.from('subtasks').update({ is_done: !subtask.is_done }).eq('id', subtask.id)
    await fetchAllData()
  }

  const addSubtask = async (taskId) => {
    if (!newSubtaskTitle.trim()) return
    await supabase.from('subtasks').insert({ task_id: taskId, title: newSubtaskTitle.trim() })
    setNewSubtaskTitle('')
    await fetchAllData()
  }

  // ==========================================
  // RENDERING CONDIZIONALE
  // ==========================================
  if (!authReady && !isRecoveryFlow) {
    return (
      <div className="min-h-[100dvh] bg-[#FFF9EB] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-[#2C1E14]" />
      </div>
    )
  }

  if (isRecoveryFlow) {
    return (
      <ResetPasswordScreen
        hasSession={Boolean(session)}
        initialError={recoveryError}
        onSuccess={() => {
          setIsRecoveryFlow(false)
          setRecoveryError(null)
          showToast('Nuova password salvata! 🔐🍌')
        }}
        onCancel={() => {
          setIsRecoveryFlow(false)
          setRecoveryError(null)
        }}
      />
    )
  }

  if (!session) return <AuthScreen />

  const memberStatsList = members.map((m) => {
    const effCap = getEffectiveCapacity(m.weekly_capacity, m.energy_level)
    const remaining = effCap - m.personal_bananas - m.active_scout_bananas
    const status = getRemainingStatus(remaining, effCap)
    return { ...m, effCap, remaining, status }
  }).sort((a, b) => b.remaining - a.remaining)

  const spaceFilteredTasks = envTasks.filter((t) => {
    if (spaceTypeFilter === 'all') return true
    const sp = envStaffs.find((s) => s.id === t.staff_id)
    return sp?.space_type === spaceTypeFilter
  })

  const filteredTasks = spaceFilteredTasks.filter((t) => {
    if (taskFilter === 'mine') return t.assignee_id === session.user.id && t.status !== 'DONE'
    if (taskFilter === 'orphan') return !t.assignee_id && t.status !== 'DONE'
    if (taskFilter === 'done') return t.status === 'DONE'
    return t.status !== 'DONE'
  })

  const orphanTasksInActiveSpace = envTasks.filter(
    (t) => t.staff_id === activeStaffId && !t.assignee_id && t.status !== 'DONE'
  )
  const myActiveTasksInEnv = envTasks.filter(
    (t) => t.assignee_id === session.user.id && t.status !== 'DONE'
  )

  const getContextualBanana = () => {
    if (reaction) return reaction
    const urgent = myActiveTasksInEnv.find((t) => t.due_date && t.due_date <= todayStr)
    if (urgent) {
      return {
        mood: 'panicking',
        text: `🚨 SVEGLIA! Oggi scade "${urgent.title}" (-${urgent.bananas}🍌). Datti una mossa!`,
      }
    }
    if (myStats.remaining <= 0) {
      return {
        mood: 'dead',
        text: `💀 Sei a ${myStats.remaining}🍌! Non hai più voglia né energia: passa un impegno prima di esplodere!`,
      }
    }
    const dryMate = memberStatsList.find((m) => m.user_id !== session.user.id && m.remaining <= 0)
    if (dryMate && myStats.remaining >= 4) {
      return {
        mood: 'smug',
        text: `👀 Psst! ${dryMate.display_name} è rimasto senza banane e tu ne hai ${myStats.remaining}🍌. Dagli una mano!`,
      }
    }
    if (orphanTasksInActiveSpace.length > 0 && myStats.remaining >= 3) {
      return {
        mood: 'sarcastic',
        text: `🍌 Ci sono ${orphanTasksInActiveSpace.length} impegni orfani in ${activeStaff?.name}. Ti avanza qualche banana?`,
      }
    }
    return { mood: myStats.status.mood, text: myStats.status.quote }
  }
  const activeBanana = getContextualBanana()

  const topKing = [...members].sort((a, b) => b.done_scout_bananas - a.done_scout_bananas)[0]
  const inviteLink = activeStaff ? `${window.location.origin}/?join=${activeStaff.invite_code}` : ''
  const activeSpaceMeta = activeStaff ? (SPACE_META[activeStaff.space_type] || SPACE_META.staff) : SPACE_META.staff

  return (
    <div
      className="min-h-[100dvh] w-full overflow-x-hidden bg-[#FFF9EB] text-[#2C1E14] pb-[calc(6.2rem+env(safe-area-inset-bottom))]"
      style={{
        fontFamily: "'Nunito', sans-serif",
        backgroundImage: 'radial-gradient(#E8DCC4 1.2px, transparent 1.2px)',
        backgroundSize: '20px 20px',
      }}
    >
      <EmojiConfetti emojis={confettiEmojis} />

      {/* TOAST */}
      {toast && (
        <div className="fixed top-[max(0.75rem,env(safe-area-inset-top))] left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-sm text-center bg-[#2C1E14] text-[#FFD43B] px-4 py-2 rounded-2xl border-2 border-[#FFD43B] shadow-[0_4px_0_#2C1E14] font-extrabold text-xs sm:text-sm animate-bounce">
          {toast}
        </div>
      )}

      {/* HEADER OTTIMIZZATO PER SCHERMI STRETTI */}
      <header className="sticky top-0 z-30 bg-[#FFF9EB]/95 backdrop-blur border-b-[3px] border-[#2C1E14] px-3 pt-[max(0.5rem,env(safe-area-inset-top))] pb-2">
        <div className="max-w-lg mx-auto space-y-1.5">
          {showEnvSwitcher && (
            <div className="grid grid-cols-2 gap-1 bg-[#F6EFE0] p-1 rounded-2xl border-2 border-[#2C1E14]">
              <button
                type="button"
                onClick={() => switchAppMode('scout')}
                className={`py-1 rounded-xl text-[11px] font-black touch-manipulation transition ${
                  isScout
                    ? 'bg-[#FFD43B] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] text-[#2C1E14]'
                    : 'text-[#6E5643]'
                }`}
              >
                ⚜️ Scout ({scoutStaffsCount})
              </button>
              <button
                type="button"
                onClick={() => switchAppMode('normal')}
                className={`py-1 rounded-xl text-[11px] font-black touch-manipulation transition ${
                  !isScout
                    ? 'bg-[#FFD43B] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] text-[#2C1E14]'
                    : 'text-[#6E5643]'
                }`}
              >
                😎 Amici & Lavoro ({normalStaffsCount})
              </button>
            </div>
          )}

          <div className="flex items-center justify-between gap-1.5">
            <div className="flex items-center gap-1.5 flex-1 min-w-0">
              <button
                onClick={() => setShowProfileModal(true)}
                className="w-9 h-9 rounded-xl bg-[#FFD43B] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation flex items-center justify-center text-lg shrink-0 transition"
                title="Il tuo profilo"
              >
                {profile?.avatar_emoji || '🍌'}
              </button>
              <div className="flex-1 min-w-0">
                {envStaffs.length > 0 ? (
                  <select
                    value={activeStaffId || ''}
                    onChange={(e) => setActiveStaffId(e.target.value)}
                    className="font-bold text-base w-full bg-transparent truncate focus:outline-none cursor-pointer"
                    style={{ fontFamily: "'Fredoka', sans-serif" }}
                  >
                    {envStaffs.map((s) => {
                      const meta = SPACE_META[s.space_type] || SPACE_META.staff
                      return (
                        <option key={s.id} value={s.id}>
                          {meta.icon} {s.name}
                        </option>
                      )
                    })}
                  </select>
                ) : (
                  <p className="font-bold text-base truncate" style={{ fontFamily: "'Fredoka', sans-serif" }}>
                    Bananometro
                  </p>
                )}
                <p className="text-[10px] font-extrabold text-[#6E5643] truncate">
                  {activeStaff
                    ? `${activeSpaceMeta.label} • ${profile?.display_name || ''}`
                    : `Ciao, ${profile?.display_name || ''}!`}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              {activeStaff && (
                <button
                  onClick={() => setShowInviteModal(true)}
                  className="px-2 py-1.5 rounded-xl bg-emerald-200 border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation text-[11px] font-extrabold flex items-center gap-1 transition"
                >
                  <Share2 className="w-3 h-3" /> Invita
                </button>
              )}
              <button
                onClick={enableNotifications}
                className={`w-8 h-8 rounded-xl border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation flex items-center justify-center transition ${
                  notifPermission === 'granted' ? 'bg-amber-200' : 'bg-white'
                }`}
                title="Attiva notifiche quotidiane"
              >
                {notifPermission === 'granted' ? <BellRing className="w-3.5 h-3.5" /> : <Bell className="w-3.5 h-3.5" />}
              </button>
              <button
                onClick={() => {
                  setNewStaffType('coca')
                  setShowStaffModal(true)
                }}
                className="w-8 h-8 rounded-xl bg-white border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation flex items-center justify-center transition"
                title={isScout ? 'Crea o entra in Co.Ca. / Staff' : 'Crea o entra in un Gruppo'}
              >
                <FolderPlus className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setShowGuide(true)}
                className="w-8 h-8 rounded-xl bg-[#FFD43B] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation flex items-center justify-center transition"
                title="Come funziona Bananometro?"
              >
                <HelpCircle className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* CONTENUTO PRINCIPALE */}
      <main className="max-w-lg mx-auto px-3 pt-3 space-y-3">
        {!loadingData && envStaffs.length === 0 && (
          <div className="bg-white border-[3px] border-[#2C1E14] rounded-3xl p-4 shadow-[4px_4px_0px_#2C1E14] text-center space-y-2.5">
            <div className="flex justify-center">
              <BananaMascot mood={activeBanana.mood} mode={appMode} size={82} onPoke={pokeBanana} poked={poked} />
            </div>
            <h2 className="text-lg font-bold" style={{ fontFamily: "'Fredoka', sans-serif" }}>
              {isScout ? 'Benvenuto al Campo Base! ⚜️' : 'Benvenuto nel tuo Casco! 😎'}
            </h2>
            <p className="text-xs font-bold text-[#6E5643]">
              {isScout
                ? <>Crea la tua <b>🏛️ Co.Ca.</b>, la tua <b>⚜️ Staff</b> o entra con un codice WhatsApp!</>
                : <>Crea il tuo gruppo <b>💼 Lavoro</b>, <b>🍻 Amici</b> o <b>🏠 Casa</b> (oppure entra con il codice WhatsApp).</>}
            </p>
            <button
              onClick={() => {
                setNewStaffType('coca')
                setShowStaffModal(true)
              }}
              className="w-full py-2.5 rounded-2xl bg-[#FFD43B] border-[3px] border-[#2C1E14] shadow-[0_3px_0_#2C1E14] active:translate-y-0.5 touch-manipulation font-extrabold text-sm transition"
              style={{ fontFamily: "'Fredoka', sans-serif" }}
            >
              {isScout ? 'Crea o Unisciti a Co.Ca. / Staff 🏕️' : 'Crea o Unisciti a un Gruppo 🚀'}
            </button>
          </div>
        )}

        {/* ================= TAB 1: CAMPO / HOME ================= */}
        {activeTab === 'campo' && (
          <>
            <section className="bg-white border-[3px] border-[#2C1E14] rounded-3xl p-3.5 shadow-[4px_4px_0px_#2C1E14]">
              <div className="flex items-center justify-between gap-1.5 mb-2.5 pb-2 border-b-2 border-dashed border-[#E8DCC4]">
                <button
                  onClick={() => setShowDailyCheckin(true)}
                  className={`px-2.5 py-1 rounded-xl border-2 border-[#2C1E14] text-[11px] font-extrabold flex items-center gap-1 shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation transition ${
                    todayCheckin ? 'bg-emerald-200 text-[#2C1E14]' : 'bg-[#FFD43B] text-[#2C1E14] animate-pulse'
                  }`}
                >
                  <Sun className="w-3.5 h-3.5 shrink-0" />
                  <span>{todayCheckin ? `Oggi: ${todayCheckin.bananas_today}🍌` : 'Check-in Oggi!'}</span>
                </button>
                {monthlyAverage && (
                  <button
                    type="button"
                    onClick={() => setShowDailyCheckin(true)}
                    className="px-2.5 py-1 rounded-xl bg-[#FFF9DB] hover:bg-[#FFF3BF] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation text-[11px] font-extrabold text-[#2C1E14] flex items-center gap-1 transition"
                    title="Vedi lo storico degli ultimi 7 giorni"
                  >
                    <span>📊 Media:</span>
                    <span className="font-black" style={{ fontFamily: "'Fredoka', sans-serif" }}>
                      {monthlyAverage}🍌
                    </span>
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2.5">
                <BananaMascot
                  mood={activeBanana.mood}
                  mode={appMode}
                  size={82}
                  onPoke={pokeBanana}
                  poked={poked}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1">
                    <span className={`px-2 py-0.5 rounded-full text-[11px] font-extrabold border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] ${myStats.status.bg} ${myStats.status.text}`}>
                      {myStats.status.label}
                    </span>
                    <span className="text-2xl font-black shrink-0" style={{ fontFamily: "'Fredoka', sans-serif" }}>
                      {myStats.remaining} 🍌
                    </span>
                  </div>
                  <div
                    key={activeBanana.text}
                    className="anim-pop relative mt-1.5 bg-[#FFF9DB] border-2 border-[#2C1E14] rounded-2xl px-2.5 py-1.5 text-[11px] leading-snug font-extrabold text-[#2C1E14] shadow-[0_2px_0_#2C1E14]"
                  >
                    “{activeBanana.text}”
                    <span className="block text-[9px] font-bold text-[#8A6D3B] mt-0.5">
                      👆 Tocca la banana per farla reagire!
                    </span>
                  </div>
                </div>
              </div>

              {/* BARRA STAMINA COMPATTA */}
              <div className="mt-3">
                <div className="flex flex-wrap justify-between gap-1 text-[10px] font-extrabold text-[#6E5643] mb-1">
                  <span>Riserva: {Math.max(0, myStats.remaining)}/{myStats.effCap}🍌</span>
                  <span>
                    🤯 -{myStats.personalTaken}
                    {activeStaff ? ` • ${activeSpaceMeta.icon} -${myStats.currentSpaceTaken}` : ''}
                    {myStats.otherSpacesInEnvTaken > 0 ? ` • Altri -${myStats.otherSpacesInEnvTaken}` : ''}
                    {myStats.otherEnvTaken > 0 ? ` • 🔒 -${myStats.otherEnvTaken}` : ''}
                  </span>
                </div>
                <div className="h-5 bg-[#F1E8D6] rounded-full border-2 border-[#2C1E14] overflow-hidden relative">
                  <div
                    className={`h-full ${myStats.status.bar} transition-all duration-300`}
                    style={{ width: `${Math.max(0, Math.min(100, (myStats.remaining / myStats.effCap) * 100))}%` }}
                  />
                  <span className="absolute inset-0 flex items-center justify-center text-[10px] font-black text-[#2C1E14]">
                    {myStats.remaining > 0 ? `${myStats.status.pctLeft}% di voglia disponibile` : '0% — RICARICA SUBITO! 💀'}
                  </span>
                </div>
                <div className="mt-2 flex justify-between items-center">
                  <button
                    onClick={() => setActiveTab('vitamia')}
                    className="text-xs font-extrabold text-indigo-700 underline touch-manipulation"
                  >
                    🤯 Sclero o 🌴 Ricarica in Vita Mia →
                  </button>
                  <span className="text-[10px] font-extrabold flex items-center gap-1 text-[#6E5643]">
                    {profile?.privacy_shield ? <><Shield className="w-3 h-3 text-indigo-600" /> Scudo ON</> : <><ShieldOff className="w-3 h-3" /> Scudo OFF</>}
                  </span>
                </div>
              </div>
            </section>

            {/* TERMOMETRO DEL GRUPPO ATTIVO */}
            {activeStaff && (
              <section className="bg-white border-[3px] border-[#2C1E14] rounded-3xl p-3.5 shadow-[4px_4px_0px_#2C1E14]">
                <div className="flex items-center justify-between mb-2 gap-1.5">
                  <h3 className="font-bold text-sm flex items-center gap-1.5 truncate" style={{ fontFamily: "'Fredoka', sans-serif" }}>
                    <Users className="w-4 h-4 shrink-0" /> Saldo {activeStaff.name} ({members.length})
                  </h3>
                  <span className="text-[9px] font-extrabold px-2 py-0.5 rounded-lg bg-[#F6EFE0] border-2 border-[#2C1E14] text-[#2C1E14] shrink-0">
                    {isScout && isCocaSpace ? '🔒 Staff nascoste' : '🔒 Altri spazi nascosti'}
                  </span>
                </div>
                <div className="flex gap-2 overflow-x-auto pb-1 snap-x">
                  {memberStatsList.map((m) => (
                    <div
                      key={m.user_id}
                      className={`min-w-[104px] snap-start p-2 rounded-2xl border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] ${m.status.bg} flex flex-col items-center text-center`}
                    >
                      <span className="text-xl">{m.avatar_emoji}</span>
                      <span className="text-[11px] font-extrabold truncate max-w-[94px] mt-0.5">
                        {m.display_name} {m.user_id === session.user.id ? '(Tu)' : ''}
                      </span>
                      <span className="text-xs font-black mt-0.5" style={{ fontFamily: "'Fredoka', sans-serif" }}>
                        {m.remaining > 0 ? `${m.remaining} 🍌` : `${m.remaining} 🍌 💀`}
                      </span>
                      {m.other_spaces_bananas > 0 && (
                        <span className="text-[9px] font-extrabold text-[#2C1E14] bg-white px-1.5 py-0.5 rounded-md border border-[#2C1E14] mt-1 flex items-center gap-0.5">
                          <Lock className="w-2.5 h-2.5" /> -{m.other_spaces_bananas}🍌
                        </span>
                      )}
                      {m.privacy_shield && m.user_id !== session.user.id && (
                        <span className="text-[9px] font-bold text-indigo-800 flex items-center gap-0.5 mt-0.5">
                          <Shield className="w-2.5 h-2.5" /> Privato
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* IMPEGNI ORFANI DELLO SPAZIO ATTIVO */}
            {orphanTasksInActiveSpace.length > 0 && (
              <section className="bg-[#FFF4E6] border-[3px] border-[#2C1E14] rounded-3xl p-3.5 shadow-[4px_4px_0px_#2C1E14]">
                <h3 className="font-bold text-sm mb-2 flex items-center gap-1.5" style={{ fontFamily: "'Fredoka', sans-serif" }}>
                  <Flame className="w-4 h-4 text-orange-600 shrink-0" /> Orfani in {activeStaff?.name} ({orphanTasksInActiveSpace.length})
                </h3>
                <div className="space-y-1.5">
                  {orphanTasksInActiveSpace.slice(0, 3).map((t) => (
                    <div key={t.id} className="bg-white p-2.5 rounded-2xl border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-extrabold text-xs sm:text-sm truncate">{t.title}</p>
                        <p className="text-[11px] font-bold text-[#6E5643]">-{t.bananas} 🍌 {t.due_date ? `• ${t.due_date}` : ''}</p>
                      </div>
                      <button
                        onClick={() => updateTask(t.id, { assignee_id: session.user.id }, `Preso! (-${t.bananas}🍌) 💪`)}
                        className="px-2.5 py-1.5 rounded-xl bg-[#FFD43B] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation text-xs font-extrabold shrink-0 transition"
                      >
                        Prendo io!
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* I MIEI IMPEGNI ATTIVI NELL'AMBIENTE CORRENTE */}
            {envStaffs.length > 0 && (
              <section className="bg-white border-[3px] border-[#2C1E14] rounded-3xl p-3.5 shadow-[4px_4px_0px_#2C1E14]">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-sm" style={{ fontFamily: "'Fredoka', sans-serif" }}>
                    I tuoi impegni attivi ({myActiveTasksInEnv.length})
                  </h3>
                  <button onClick={() => setActiveTab('missioni')} className="text-xs font-extrabold underline text-[#6E5643] touch-manipulation">
                    Filtra / Tutti →
                  </button>
                </div>
                {myActiveTasksInEnv.length === 0 ? (
                  <p className="text-xs font-bold text-[#6E5643] py-2 text-center">
                    Zero impegni attivi! Tutte le tue banane sono salve 🌴🍌
                  </p>
                ) : (
                  <div className="space-y-1.5">
                    {myActiveTasksInEnv.slice(0, 3).map((t) => {
                      const sp = envStaffs.find((s) => s.id === t.staff_id)
                      const meta = SPACE_META[sp?.space_type] || SPACE_META.staff
                      return (
                        <div key={t.id} className="p-2.5 rounded-2xl bg-[#FFFDF7] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5 mb-0.5">
                              {sp && (
                                <span className={`inline-block px-1.5 py-0.5 rounded-md border border-[#2C1E14] text-[9px] font-extrabold ${meta.badge}`}>
                                  {meta.icon} {sp.name}
                                </span>
                              )}
                              <span className="text-[10px] font-black text-rose-800">-{t.bananas}🍌</span>
                            </div>
                            <p className="font-extrabold text-xs sm:text-sm truncate">{t.title}</p>
                          </div>
                          <button
                            onClick={() => updateTask(t.id, { status: 'DONE', completed_at: new Date().toISOString() }, `Fatto! +${t.bananas}🍌 liberate 🎉`)}
                            className="p-2 rounded-xl bg-emerald-200 border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation shrink-0 transition"
                            title="Segna come fatto e recupera banane"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#2C1E14]" />
                          </button>
                        </div>
                      )
                    })}
                  </div>
                )}
              </section>
            )}
          </>
        )}

        {/* ================= TAB 2: IMPEGNI ================= */}
        {activeTab === 'missioni' && (
          <section className="space-y-2.5">
            <div className="bg-white p-2 rounded-2xl border-[3px] border-[#2C1E14] shadow-[4px_4px_0_#2C1E14] space-y-1.5">
              <div className="grid grid-cols-4 gap-1">
                {[
                  { id: 'all', label: '🌍 Tutti' },
                  { id: 'coca', label: `${SPACE_META.coca.icon} ${SPACE_META.coca.label}` },
                  { id: 'staff', label: `${SPACE_META.staff.icon} ${SPACE_META.staff.label}` },
                  { id: 'altro', label: `${SPACE_META.altro.icon} ${SPACE_META.altro.label}` },
                ].map((spFilter) => (
                  <button
                    key={spFilter.id}
                    onClick={() => setSpaceTypeFilter(spFilter.id)}
                    className={`py-1.5 px-1 rounded-xl border-2 text-[11px] font-extrabold truncate active:translate-y-0.5 touch-manipulation transition ${
                      spaceTypeFilter === spFilter.id
                        ? 'bg-[#2C1E14] border-[#2C1E14] text-[#FFD43B] shadow-[0_2px_0_#6E5643]'
                        : 'bg-[#F6EFE0] border-[#2C1E14] text-[#2C1E14] shadow-[0_2px_0_#2C1E14]'
                    }`}
                  >
                    {spFilter.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-4 gap-1 pt-1.5 border-t-2 border-dashed border-[#E8DCC4]">
                {[
                  { id: 'mine', label: 'Miei' },
                  { id: 'all', label: 'Tutti' },
                  { id: 'orphan', label: 'Orfani' },
                  { id: 'done', label: 'Fatti' },
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setTaskFilter(f.id)}
                    className={`py-1.5 rounded-xl text-xs font-extrabold touch-manipulation transition ${
                      taskFilter === f.id
                        ? 'bg-[#FFD43B] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] text-[#2C1E14]'
                        : 'text-[#6E5643]'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {filteredTasks.length === 0 ? (
              <div className="bg-white border-[3px] border-[#2C1E14] rounded-3xl p-6 text-center shadow-[4px_4px_0_#2C1E14]">
                <p className="text-xs sm:text-sm font-extrabold text-[#6E5643]">
                  {envStaffs.length === 0
                    ? (isScout ? 'Crea prima una Co.Ca. o una Staff dal tasto 📁+ in alto!' : 'Crea prima un gruppo Lavoro, Amici o Casa dal tasto 📁+ in alto!')
                    : 'Nessun impegno in questa vista! Goditi le banane 🌴🍌'}
                </p>
              </div>
            ) : (
              filteredTasks.map((t) => {
                const assignee = envMembers.find((m) => m.user_id === t.assignee_id)
                const ev = envEvents.find((e) => e.id === t.event_id)
                const sp = envStaffs.find((s) => s.id === t.staff_id)
                const meta = SPACE_META[sp?.space_type] || SPACE_META.staff
                const isExpanded = expandedTaskId === t.id
                return (
                  <div key={t.id} className="bg-white border-[3px] border-[#2C1E14] rounded-3xl p-3.5 shadow-[4px_4px_0_#2C1E14]">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1 mb-1">
                          {sp && (
                            <span className={`inline-block px-2 py-0.5 rounded-lg border-2 border-[#2C1E14] text-[10px] font-extrabold ${meta.badge}`}>
                              {meta.icon} {sp.name}
                            </span>
                          )}
                          {ev && (
                            <span className="inline-block px-2 py-0.5 rounded-lg bg-[#F6EFE0] border-2 border-[#2C1E14] text-[10px] font-extrabold">
                              📌 {ev.title}
                            </span>
                          )}
                        </div>
                        <h4 className={`font-extrabold text-sm sm:text-base ${t.status === 'DONE' ? 'line-through text-gray-400' : ''}`}>
                          {t.title}
                        </h4>
                        <div className="flex flex-wrap items-center gap-1.5 mt-1 text-xs font-bold text-[#6E5643]">
                          <span className="px-2 py-0.5 rounded-lg bg-rose-100 border-2 border-[#2C1E14] text-rose-950 font-black text-[11px]">
                            -{t.bananas} 🍌
                          </span>
                          {t.due_date && <span className="flex items-center gap-0.5 text-[11px]"><Calendar className="w-3 h-3" /> {t.due_date}</span>}
                          <span className="text-[11px]">• {assignee ? `${assignee.avatar_emoji} ${assignee.display_name}` : '❓ Orfano'}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => setExpandedTaskId(isExpanded ? null : t.id)}
                        className="p-1.5 rounded-xl bg-[#F6EFE0] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation shrink-0 transition"
                      >
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-1.5 mt-2.5">
                      {t.status !== 'DONE' ? (
                        <>
                          {!t.assignee_id && (
                            <button
                              onClick={() => updateTask(t.id, { assignee_id: session.user.id }, `Preso! (-${t.bananas}🍌)`)}
                              className="px-2.5 py-1.5 rounded-xl bg-[#FFD43B] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation text-xs font-extrabold transition"
                            >
                              Prendo io!
                            </button>
                          )}
                          <button
                            onClick={() => updateTask(t.id, { status: 'DONE', completed_at: new Date().toISOString() }, `Smaltito! +${t.bananas}🍌 liberate 🎉`)}
                            className="px-2.5 py-1.5 rounded-xl bg-emerald-200 border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation text-xs font-extrabold flex items-center gap-1 transition"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" /> Fatto (+{t.bananas}🍌)
                          </button>
                          {t.staff_id === activeStaffId && (
                            <button
                              onClick={() => setPassTask(t)}
                              className="px-2.5 py-1.5 rounded-xl bg-sky-200 border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation text-xs font-extrabold flex items-center gap-1 transition"
                            >
                              <ArrowRightLeft className="w-3.5 h-3.5" /> Passa
                            </button>
                          )}
                        </>
                      ) : (
                        <button
                          onClick={() => updateTask(t.id, { status: 'TODO', completed_at: null }, 'Impegno riaperto')}
                          className="px-2.5 py-1.5 rounded-xl bg-amber-200 border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation text-xs font-extrabold transition"
                        >
                          Riapri
                        </button>
                      )}
                      <button
                        onClick={() => deleteTask(t.id)}
                        className="ml-auto p-1.5 rounded-xl bg-rose-100 border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation text-rose-900 transition"
                        title="Elimina"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {isExpanded && (
                      <div className="mt-2.5 pt-2.5 border-t-2 border-dashed border-[#E8DCC4] space-y-2">
                        <p className="text-[11px] font-extrabold uppercase text-[#6E5643]">Checklist interna</p>
                        {(t.subtasks || []).map((st) => (
                          <label key={st.id} className="flex items-center gap-2 text-xs sm:text-sm font-bold cursor-pointer">
                            <input
                              type="checkbox"
                              checked={st.is_done}
                              onChange={() => toggleSubtask(st)}
                              className="w-4 h-4 accent-[#2C1E14]"
                            />
                            <span className={st.is_done ? 'line-through text-gray-400' : ''}>{st.title}</span>
                          </label>
                        ))}
                        <div className="flex gap-1.5 mt-1.5">
                          <input
                            type="text"
                            value={newSubtaskTitle}
                            onChange={(e) => setNewSubtaskTitle(e.target.value)}
                            placeholder="Aggiungi step..."
                            className="flex-1 min-w-0 px-3 py-1.5 rounded-xl border-2 border-[#2C1E14] text-base font-bold bg-[#FFFDF7]"
                          />
                          <button
                            onClick={() => addSubtask(t.id)}
                            className="px-3.5 py-1.5 rounded-xl bg-[#FFD43B] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation text-sm font-extrabold shrink-0 transition"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )
              })
            )}
          </section>
        )}

        {/* ================= TAB 3: VITA MIA ================= */}
        {activeTab === 'vitamia' && profile && (
          <div className="space-y-3">
            {/* SCHEDA UNICA: BANANE DI OGGI + MEDIA MESE */}
            <section className="bg-[#FFF9DB] border-[3px] border-[#2C1E14] rounded-3xl p-3.5 shadow-[4px_4px_0_#2C1E14] space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-bold text-sm sm:text-base flex items-center gap-1.5" style={{ fontFamily: "'Fredoka', sans-serif" }}>
                  <Sun className="w-4 h-4 text-amber-600 shrink-0" /> Le tue Banane di Oggi
                </h3>
                {monthlyAverage && (
                  <span
                    className="px-2.5 py-0.5 rounded-xl bg-white border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] text-[11px] font-black shrink-0"
                    style={{ fontFamily: "'Fredoka', sans-serif" }}
                  >
                    📊 Media: {monthlyAverage}🍌
                  </span>
                )}
              </div>

              <p className="text-xs font-bold text-[#6E5643]">
                Parti con <b className="text-[#2C1E14]">{myStats.effCap} 🍌</b> oggi (te ne restano{' '}
                <b className="text-[#2C1E14]">{myStats.remaining} 🍌</b> dopo vita e impegni).
              </p>

              <div className="flex items-center justify-between gap-2 bg-white p-2 rounded-2xl border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14]">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => syncTodayBananas(myStats.effCap - 1)}
                    className="w-9 h-9 rounded-xl bg-[#F6EFE0] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation font-black text-lg transition"
                  >
                    -
                  </button>
                  <span className="text-xl sm:text-2xl font-black min-w-[66px] text-center" style={{ fontFamily: "'Fredoka', sans-serif" }}>
                    {myStats.effCap} 🍌
                  </span>
                  <button
                    type="button"
                    onClick={() => syncTodayBananas(myStats.effCap + 1)}
                    className="w-9 h-9 rounded-xl bg-[#F6EFE0] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation font-black text-lg transition"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setShowDailyCheckin(true)}
                  className="px-3 py-2 rounded-xl bg-[#FFD43B] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation font-extrabold text-xs shrink-0 transition"
                >
                  Preset / Storico 📅
                </button>
              </div>
            </section>

            {/* MOMENTI TRANQUILLI (+🍌) */}
            <section className="bg-emerald-50 border-[3px] border-[#2C1E14] rounded-3xl p-3.5 shadow-[4px_4px_0_#2C1E14] space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-bold text-sm flex items-center gap-1.5" style={{ fontFamily: "'Fredoka', sans-serif" }}>
                  <Sparkles className="w-4 h-4 text-emerald-700 shrink-0" /> Momenti Tranquilli (+🍌)
                </h3>
                <button
                  onClick={() => syncTodayBananas(18)}
                  className="text-[11px] font-extrabold underline text-emerald-900 shrink-0 touch-manipulation"
                >
                  Reset (18🍌)
                </button>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {CHILL_MOMENTS.map((m) => (
                  <button
                    key={m.label}
                    onClick={() => applyChillMoment(m)}
                    className="px-2 py-1.5 rounded-xl bg-white hover:bg-emerald-200 border-2 border-[#2C1E14] text-[11px] font-extrabold shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation flex items-center justify-between gap-1 transition"
                  >
                    <span className="truncate">{m.emoji} {m.label}</span>
                    <span className="text-emerald-700 shrink-0">+{m.bonus}🍌</span>
                  </button>
                ))}
              </div>
            </section>

            {/* AREE DELLO SCLERO (-🍌) */}
            <section className="bg-rose-50 border-[3px] border-[#2C1E14] rounded-3xl p-3.5 shadow-[4px_4px_0_#2C1E14] space-y-2.5">
              <h3 className="font-bold text-sm" style={{ fontFamily: "'Fredoka', sans-serif" }}>
                🤯 Aree dello Sclero (consumano 🍌)
              </h3>

              {activePersonalLoads.length > 0 && (
                <div className="space-y-1.5">
                  {activePersonalLoads.map((l) => (
                    <div key={l.id} className="p-2 rounded-2xl bg-white border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-extrabold text-[#2C1E14] truncate">{l.label}</p>
                        <p className="text-[11px] font-bold text-rose-700">
                          -{l.bananas} 🍌 {l.expires_at ? `• Fino al ${l.expires_at}` : '• Attivo ora'}
                        </p>
                      </div>
                      <button
                        onClick={() => deleteScleroArea(l.id)}
                        className="p-1.5 rounded-xl bg-emerald-100 border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation text-emerald-900 shrink-0 transition"
                        title="Sclero passato!"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-2 gap-1.5">
                {SCLERO_AREAS.map((p) => (
                  <button
                    key={p.label}
                    onClick={() => addScleroArea(`${p.emoji} ${p.label}`, p.bananas)}
                    className="px-2 py-1.5 rounded-xl bg-white hover:bg-rose-200 border-2 border-[#2C1E14] text-[11px] font-extrabold shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation flex items-center justify-between gap-1 transition"
                  >
                    <span className="truncate">{p.emoji} {p.label}</span>
                    <span className="text-rose-700 shrink-0">-{p.bananas}🍌</span>
                  </button>
                ))}
              </div>

              <div className="pt-2 border-t-2 border-dashed border-rose-300 space-y-2">
                <input
                  type="text"
                  value={customLoadLabel}
                  onChange={(e) => setCustomLoadLabel(e.target.value)}
                  placeholder="Sclero personalizzato..."
                  className="w-full px-3 py-2 rounded-xl border-2 border-[#2C1E14] text-base font-bold bg-white"
                />
                <div className="grid grid-cols-[102px_minmax(0,1fr)] gap-2 items-end">
                  <div>
                    <label className="block text-[10px] font-extrabold text-rose-900 mb-0.5">Banane</label>
                    <select
                      value={customLoadBananas}
                      onChange={(e) => setCustomLoadBananas(Number(e.target.value))}
                      className="block w-full max-w-full min-w-0 h-[42px] box-border px-2.5 rounded-xl border-2 border-[#2C1E14] text-base font-extrabold bg-white"
                    >
                      {[1, 2, 3, 4, 5, 6, 8, 10].map((n) => (
                        <option key={n} value={n}>-{n} 🍌</option>
                      ))}
                    </select>
                  </div>
                  <div className="min-w-0">
                    <label className="block text-[10px] font-extrabold text-rose-900 mb-0.5">Scadenza (opz.)</label>
                    <input
                      type="date"
                      value={customLoadExpires}
                      onChange={(e) => setCustomLoadExpires(e.target.value)}
                      className="appearance-none block w-full max-w-full min-w-0 h-[42px] box-border px-2.5 rounded-xl border-2 border-[#2C1E14] text-base font-bold bg-white"
                    />
                  </div>
                </div>
                <button
                  onClick={() => {
                    addScleroArea(customLoadLabel, customLoadBananas, customLoadExpires)
                    setCustomLoadLabel('')
                    setCustomLoadExpires('')
                  }}
                  className="w-full py-2 rounded-xl bg-rose-400 text-[#2C1E14] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation text-xs font-extrabold transition"
                >
                  + Aggiungi Sclero (-{customLoadBananas}🍌)
                </button>
              </div>
            </section>

            {/* ROUTINE BASE & PROMEMORIA NOTIFICA */}
            <section className="bg-white border-[3px] border-[#2C1E14] rounded-3xl p-3.5 shadow-[4px_4px_0_#2C1E14] space-y-3">
              <div>
                <div className="flex justify-between text-xs font-extrabold mb-1">
                  <span>🏠 Routine di Base (Lavoro / Studio / Casa)</span>
                  <span className="text-sm font-black text-indigo-700" style={{ fontFamily: "'Fredoka', sans-serif" }}>
                    -{profile.base_life_load} 🍌
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="25"
                  value={profile.base_life_load}
                  onChange={(e) => updateProfileField({ base_life_load: Number(e.target.value) })}
                  className="w-full accent-indigo-600"
                />
              </div>

              <div className="pt-2.5 border-t-2 border-dashed border-[#E8DCC4] space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-extrabold">🔔 Promemoria Check-in</p>
                    <p className="text-[11px] font-bold text-[#6E5643]">Avviso quotidiano alle:</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <input
                      type="time"
                      value={profile.daily_notif_time || '08:30'}
                      onChange={(e) => updateProfileField({ daily_notif_time: e.target.value })}
                      className="px-2.5 py-1.5 rounded-xl border-2 border-[#2C1E14] text-base font-extrabold bg-[#FFFDF7]"
                    />
                    <button
                      type="button"
                      onClick={enableNotifications}
                      className="px-3 py-2 rounded-xl bg-[#FFD43B] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation text-xs font-extrabold transition"
                    >
                      {notifPermission === 'granted' ? 'Test' : 'Attiva'}
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={downloadDailyCalendarReminder}
                  className="w-full py-2 px-3 rounded-xl bg-[#FFF9DB] hover:bg-[#FFF3BF] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation text-xs font-extrabold text-[#2C1E14] transition"
                >
                  📅 Aggiungi al Calendario iPhone (suona anche ad app chiusa)
                </button>
              </div>
            </section>

            {/* SCUDO PRIVACY */}
            <section className="bg-indigo-50 border-[3px] border-[#2C1E14] rounded-3xl p-3.5 shadow-[4px_4px_0_#2C1E14]">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-bold text-sm flex items-center gap-1.5" style={{ fontFamily: "'Fredoka', sans-serif" }}>
                    <Shield className="w-4 h-4 text-indigo-700 shrink-0" /> Scudo Privacy 🛡️
                  </h3>
                  <p className="text-[11px] font-bold text-indigo-900/80 mt-0.5 leading-snug">
                    {profile.privacy_shield
                      ? 'Attivo: gli altri vedono solo quante banane ti restano, mai i tuoi scleri.'
                      : 'Disattivo: gli altri possono leggere le etichette dei tuoi scleri.'}
                  </p>
                </div>
                <button
                  onClick={() => updateProfileField({ privacy_shield: !profile.privacy_shield })}
                  className={`px-3.5 py-2 rounded-2xl border-2 border-[#2C1E14] font-extrabold text-xs shadow-[0_3px_0_#2C1E14] active:translate-y-0.5 touch-manipulation shrink-0 transition ${
                    profile.privacy_shield ? 'bg-indigo-600 text-white' : 'bg-white text-[#2C1E14]'
                  }`}
                >
                  {profile.privacy_shield ? 'ON 🛡️' : 'OFF'}
                </button>
              </div>
            </section>
          </div>
        )}

        {/* ================= TAB 4: GRUPPO / CO.CA. & BANANA D'ORO ================= */}
        {activeTab === 'staff' && (
          <div className="space-y-3">
            {activeStaff && (
              <div className="bg-[#FFF9DB] border-2 border-[#2C1E14] rounded-2xl p-2.5 shadow-[0_3px_0_#2C1E14] text-xs font-bold text-[#2C1E14] flex items-start gap-2">
                <Lock className="w-4 h-4 shrink-0 mt-0.5 text-[#2C1E14]" />
                <span>
                  {isScout && isCocaSpace
                    ? 'In Co.Ca. vedi gli impegni di Co.Ca. e il saldo reale di ogni capo. Gli impegni delle singole Staff restano riservati.'
                    : 'Qui vedi il saldo banane reale di ciascuno (incluso quanto già impegnato altrove).'}
                </span>
              </div>
            )}

            {topKing && topKing.done_scout_bananas > 0 && (
              <section className="bg-gradient-to-br from-[#FFE066] to-[#FAB005] border-[3px] border-[#2C1E14] rounded-3xl p-4 shadow-[4px_4px_0_#2C1E14] text-center">
                <Trophy className="w-7 h-7 mx-auto text-[#2C1E14]" />
                <p className="text-[11px] font-black uppercase tracking-wider mt-1">
                  Banana d'Oro • {activeStaff?.name}
                </p>
                <p className="text-2xl mt-1">{topKing.avatar_emoji}</p>
                <h3 className="text-lg font-bold" style={{ fontFamily: "'Fredoka', sans-serif" }}>
                  {topKing.display_name}
                </h3>
                <p className="text-xs font-extrabold mt-0.5">
                  {topKing.done_scout_bananas} 🍌 investite in impegni completati qui!
                </p>
              </section>
            )}

            <section className="bg-white border-[3px] border-[#2C1E14] rounded-3xl p-3.5 shadow-[4px_4px_0_#2C1E14] space-y-2.5">
              <h3 className="font-bold text-sm sm:text-base" style={{ fontFamily: "'Fredoka', sans-serif" }}>
                Chi ha più banane rimaste? ({activeStaff?.name || 'Nessuno spazio'})
              </h3>
              {envStaffs.length === 0 ? (
                <p className="text-xs font-bold text-[#6E5643]">
                  Nessuno spazio attivo qui. Creane uno dal pulsante 📁+ in alto!
                </p>
              ) : (
                memberStatsList.map((m) => (
                  <div key={m.user_id} className="p-2.5 rounded-2xl bg-[#FFFDF7] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-extrabold text-xs sm:text-sm truncate">
                        {m.avatar_emoji} {m.display_name}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-black border-2 border-[#2C1E14] shrink-0 ${m.status.bg}`}
                        style={{ fontFamily: "'Fredoka', sans-serif" }}
                      >
                        {m.remaining > 0 ? `${m.remaining} 🍌 libere` : `${m.remaining} 🍌 💀`}
                      </span>
                    </div>
                    <div className="h-3 bg-[#F1E8D6] rounded-full border-2 border-[#2C1E14] overflow-hidden">
                      <div
                        className={`${m.status.bar} h-full transition-all`}
                        style={{ width: `${Math.max(0, Math.min(100, (m.remaining / m.effCap) * 100))}%` }}
                      />
                    </div>
                    <div className="flex flex-wrap justify-between gap-1 text-[10px] font-bold text-[#6E5643]">
                      <span>
                        🤯 -{m.personal_bananas} • {activeSpaceMeta.icon} -{m.current_space_bananas}
                        {m.other_spaces_bananas > 0 ? ` • 🔒 -${m.other_spaces_bananas}` : ''}
                      </span>
                      <span>✅ {m.done_scout_bananas} fatte</span>
                    </div>
                    {m.visible_life_labels?.length > 0 && (
                      <p className="text-[10px] font-bold text-indigo-700">
                        Scleri dichiarati: {m.visible_life_labels.join(', ')}
                      </p>
                    )}
                  </div>
                ))
              )}
            </section>
          </div>
        )}
      </main>

      {/* FLOATING ACTION BUTTON (+) */}
      {envStaffs.length > 0 && (
        <button
          onClick={openNewTaskModal}
          className="fixed bottom-[calc(4.75rem+env(safe-area-inset-bottom))] right-4 z-30 w-13 h-13 p-3 rounded-2xl bg-[#FFD43B] border-[3px] border-[#2C1E14] shadow-[0_4px_0_#2C1E14] active:translate-y-0.5 touch-manipulation flex items-center justify-center transition"
          title="Nuovo Impegno"
        >
          <Plus className="w-7 h-7 stroke-[3]" />
        </button>
      )}

      {/* BOTTOM NAV */}
      <nav className="fixed bottom-0 inset-x-0 z-30 bg-white border-t-[3px] border-[#2C1E14] px-2 pt-1.5 pb-[max(0.6rem,env(safe-area-inset-bottom))]">
        <div className="max-w-lg mx-auto grid grid-cols-4 gap-1">
          {[
            { id: 'campo', label: isScout ? 'Campo' : 'Home', icon: Compass },
            { id: 'missioni', label: 'Impegni', icon: ScrollText },
            { id: 'vitamia', label: 'Vita Mia', icon: Heart },
            { id: 'staff', label: isScout && isCocaSpace ? 'Co.Ca.' : 'Gruppo', icon: Trophy },
          ].map((tab) => {
            const Icon = tab.icon
            const active = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-1.5 rounded-2xl flex flex-col items-center gap-0.5 touch-manipulation transition ${
                  active
                    ? 'bg-[#FFD43B] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] font-black'
                    : 'text-[#6E5643] font-bold'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[11px]">{tab.label}</span>
              </button>
            )
          })}
        </div>
      </nav>

      {/* MODAL: NUOVO IMPEGNO */}
      {showNewTask && envStaffs.length > 0 && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center p-3 sm:p-4">
          <form onSubmit={handleCreateTask} className="w-full max-w-md bg-white border-[3px] border-[#2C1E14] rounded-3xl p-4 sm:p-5 pb-[max(1.15rem,env(safe-area-inset-bottom))] shadow-[6px_6px_0_#2C1E14] max-h-[88dvh] overflow-y-auto overscroll-contain space-y-2.5">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-lg" style={{ fontFamily: "'Fredoka', sans-serif" }}>
                Nuovo Impegno 🍌
              </h3>
              <button
                type="button"
                onClick={() => setShowNewTask(false)}
                className="p-1.5 rounded-xl bg-[#F6EFE0] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <label className="text-xs font-extrabold text-[#6E5643]">Dove vuoi mettere questo impegno?</label>
              <select
                value={taskForm.staff_id}
                onChange={(e) => setTaskForm({ ...taskForm, staff_id: e.target.value, event_id: '' })}
                className="w-full mt-1 px-3 py-2 rounded-xl border-2 border-[#2C1E14] text-base font-extrabold bg-[#FFF9DB]"
              >
                {envStaffs.map((s) => {
                  const meta = SPACE_META[s.space_type] || SPACE_META.staff
                  return (
                    <option key={s.id} value={s.id}>
                      {meta.icon} {s.name} ({meta.label})
                    </option>
                  )
                })}
              </select>
            </div>

            <input
              type="text"
              required
              value={taskForm.title}
              onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })}
              placeholder={isScout ? 'Es. Organizzare cambusa / Pullmann...' : 'Es. Prenotare pizzeria / Slide...'}
              className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#2C1E14] text-base font-bold bg-[#FFFDF7]"
            />
            <div>
              <label className="text-xs font-extrabold text-[#6E5643]">Quante banane prende? (-{taskForm.bananas}🍌)</label>
              <div className="grid grid-cols-5 gap-1.5 mt-1">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setTaskForm({ ...taskForm, bananas: n })}
                    className={`py-2 rounded-xl border-2 border-[#2C1E14] font-extrabold text-sm active:translate-y-0.5 touch-manipulation transition ${
                      taskForm.bananas === n
                        ? 'bg-[#FFD43B] shadow-[0_3px_0_#2C1E14]'
                        : 'bg-[#FFFDF7] shadow-[0_2px_0_#2C1E14]'
                    }`}
                  >
                    -{n}🍌
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input
                type="date"
                value={taskForm.due_date}
                onChange={(e) => setTaskForm({ ...taskForm, due_date: e.target.value })}
                aria-label="Data di scadenza"
                className="appearance-none block w-full max-w-full min-w-0 h-[42px] box-border px-3 py-2 rounded-xl border-2 border-[#2C1E14] text-base font-bold bg-[#FFFDF7]"
              />
              <select
                value={taskForm.assignee_id}
                onChange={(e) => setTaskForm({ ...taskForm, assignee_id: e.target.value })}
                className="block w-full max-w-full min-w-0 h-[42px] box-border px-3 py-2 rounded-xl border-2 border-[#2C1E14] text-base font-bold bg-white"
              >
                <option value="">❓ Orfano</option>
                <option value={session.user.id}>🙋 A me ({profile?.display_name})</option>
                {envMembers
                  .filter((m) => m.user_id !== session.user.id)
                  .map((m) => (
                    <option key={m.user_id} value={m.user_id}>
                      {m.avatar_emoji} {m.display_name}
                    </option>
                  ))}
              </select>
            </div>
            <select
              value={taskForm.event_id}
              onChange={(e) => setTaskForm({ ...taskForm, event_id: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border-2 border-[#2C1E14] text-base font-bold bg-white"
            >
              <option value="">Nessun evento / progetto</option>
              {envEvents
                .filter((ev) => ev.staff_id === (taskForm.staff_id || activeStaffId))
                .map((ev) => (
                  <option key={ev.id} value={ev.id}>📌 {ev.title}</option>
                ))}
            </select>
            <input
              type="text"
              value={taskForm.new_event_title}
              onChange={(e) => setTaskForm({ ...taskForm, new_event_title: e.target.value })}
              placeholder={isScout ? '...oppure nuovo evento (es. Campo Invernale)' : '...oppure nuovo progetto (es. Weekend al mare)'}
              className="w-full px-3 py-2 rounded-xl border-2 border-dashed border-[#2C1E14] text-base font-bold bg-[#FFFDF7]"
            />
            <button
              type="submit"
              className="w-full py-3 rounded-2xl bg-[#FFD43B] border-[3px] border-[#2C1E14] shadow-[0_4px_0_#2C1E14] active:translate-y-0.5 touch-manipulation font-extrabold text-base transition"
              style={{ fontFamily: "'Fredoka', sans-serif" }}
            >
              Crea Impegno
            </button>
          </form>
        </div>
      )}

      {/* MODAL: PASSA L'IMPEGNO */}
      {passTask && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center p-3 sm:p-4">
          <div className="w-full max-w-md bg-white border-[3px] border-[#2C1E14] rounded-3xl p-4 sm:p-5 pb-[max(1.15rem,env(safe-area-inset-bottom))] shadow-[6px_6px_0_#2C1E14] max-h-[88dvh] overflow-y-auto overscroll-contain space-y-3">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-lg" style={{ fontFamily: "'Fredoka', sans-serif" }}>Passa l'Impegno 🤝</h3>
              <button
                onClick={() => setPassTask(null)}
                className="p-1.5 rounded-xl bg-[#F6EFE0] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs font-bold text-[#6E5643]">
              Scegli chi ha più banane rimaste in <b>{activeStaff?.name}</b> per <b>"{passTask.title}"</b> (costa -{passTask.bananas}🍌):
            </p>
            <div className="space-y-2 max-h-60 overflow-y-auto">
              <button
                onClick={() => { updateTask(passTask.id, { assignee_id: null }, 'Rimesso tra gli Orfani'); setPassTask(null) }}
                className="w-full p-3 rounded-2xl bg-[#FFF4E6] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation text-left text-sm font-extrabold transition"
              >
                ❓ Rimetti nel pool comune (Orfano)
              </button>
              {memberStatsList.map((m) => (
                <button
                  key={m.user_id}
                  onClick={() => { updateTask(passTask.id, { assignee_id: m.user_id }, `Passato a ${m.display_name}!`); setPassTask(null) }}
                  className="w-full p-3 rounded-2xl bg-[#FFFDF7] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation flex items-center justify-between gap-2 text-sm font-extrabold transition"
                >
                  <span className="truncate">{m.avatar_emoji} {m.display_name}</span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full border-2 border-[#2C1E14] text-xs font-black shrink-0 ${m.status.bg}`}
                    style={{ fontFamily: "'Fredoka', sans-serif" }}
                  >
                    {m.remaining > 0 ? `${m.remaining} 🍌` : `${m.remaining} 🍌 💀`}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MODAL: CREA / UNISCITI A GRUPPO */}
      {showStaffModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center p-3 sm:p-4">
          <div className="w-full max-w-md bg-white border-[3px] border-[#2C1E14] rounded-3xl p-4 sm:p-5 pb-[max(1.15rem,env(safe-area-inset-bottom))] shadow-[6px_6px_0_#2C1E14] max-h-[88dvh] overflow-y-auto overscroll-contain space-y-3.5">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-lg" style={{ fontFamily: "'Fredoka', sans-serif" }}>
                {isScout ? 'Spazi Scout ⚜️' : 'I tuoi Gruppi 😎'}
              </h3>
              <button
                onClick={() => setShowStaffModal(false)}
                className="p-1.5 rounded-xl bg-[#F6EFE0] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleCreateStaff} className="space-y-2.5">
              <label className="text-xs font-extrabold uppercase text-[#6E5643]">
                {isScout ? '1. Tipo di spazio Scout:' : '1. Tipo di gruppo:'}
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {['coca', 'staff', 'altro'].map((key) => {
                  const opt = SPACE_META[key]
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setNewStaffType(key)}
                      className={`p-2 rounded-2xl border-2 border-[#2C1E14] text-center active:translate-y-0.5 touch-manipulation transition ${
                        newStaffType === key
                          ? 'bg-[#FFD43B] shadow-[0_3px_0_#2C1E14]'
                          : 'bg-[#FFFDF7] shadow-[0_2px_0_#2C1E14]'
                      }`}
                    >
                      <p className="text-base">{opt.icon}</p>
                      <p className="text-xs font-black">{opt.label}</p>
                      <p className="text-[9px] font-bold text-[#5C4636] truncate">{opt.desc}</p>
                    </button>
                  )
                })}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newStaffName}
                  onChange={(e) => setNewStaffName(e.target.value)}
                  placeholder={
                    isScout
                      ? (newStaffType === 'coca' ? 'Es. Co.Ca. Pistoia 1' : newStaffType === 'staff' ? 'Es. Staff Reparto' : 'Es. Pattuglia')
                      : (newStaffType === 'coca' ? 'Es. Team Ufficio' : newStaffType === 'staff' ? 'Es. Amici del Sabato' : 'Es. Casa')
                  }
                  className="flex-1 min-w-0 px-3 py-2 rounded-xl border-2 border-[#2C1E14] text-base font-bold bg-[#FFFDF7]"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#FFD43B] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation font-extrabold text-sm shrink-0 transition"
                >
                  Crea
                </button>
              </div>
            </form>

            <div className="border-t-2 border-dashed border-[#E8DCC4] pt-3">
              <form onSubmit={handleJoinStaff} className="space-y-2">
                <label className="text-xs font-extrabold uppercase text-[#6E5643]">2. Entra con Codice Invito</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={joinCode}
                    onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                    placeholder="ES. A1B2C3"
                    className="flex-1 min-w-0 px-3 py-2 rounded-xl border-2 border-[#2C1E14] text-base font-black uppercase tracking-widest bg-[#FFFDF7]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-emerald-300 border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation font-extrabold text-sm shrink-0 transition"
                  >
                    Entra
                  </button>
                </div>
              </form>
            </div>

            {!showEnvSwitcher && (
              <div className="border-t-2 border-dashed border-[#E8DCC4] pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowStaffModal(false)
                    switchAppMode(isScout ? 'normal' : 'scout')
                  }}
                  className="w-full py-2.5 px-3 rounded-2xl bg-[#FFF9EB] hover:bg-[#FFF3BF] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation text-xs font-extrabold text-[#2C1E14] text-center transition"
                >
                  {isScout
                    ? '+ Attiva anche Ambiente Personale (Amici & Lavoro) 😎'
                    : '+ Attiva anche Ambiente Scout (Co.Ca. & Staff) ⚜️'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* MODAL: INVITA */}
      {showInviteModal && activeStaff && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center p-3 sm:p-4">
          <div className="w-full max-w-md bg-white border-[3px] border-[#2C1E14] rounded-3xl p-4 sm:p-5 pb-[max(1.15rem,env(safe-area-inset-bottom))] shadow-[6px_6px_0_#2C1E14] max-h-[88dvh] overflow-y-auto overscroll-contain space-y-3 text-center">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-lg truncate" style={{ fontFamily: "'Fredoka', sans-serif" }}>
                Invita in {activeStaff.name} 📲
              </h3>
              <button
                onClick={() => setShowInviteModal(false)}
                className="p-1.5 rounded-xl bg-[#F6EFE0] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation shrink-0 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs font-bold text-[#6E5643]">
              Manda questo codice o link su WhatsApp per far entrare gli altri in <b>{activeStaff.name}</b>:
            </p>
            <div className="p-3 rounded-2xl bg-[#FFF9DB] border-2 border-[#2C1E14] shadow-[0_3px_0_#2C1E14] text-2xl font-black tracking-widest">
              {activeStaff.invite_code}
            </div>
            <button
              onClick={() => {
                navigator.clipboard.writeText(`Unisciti a "${activeStaff.name}" su Bananometro! 🍌\nLink: ${inviteLink}\nCodice: ${activeStaff.invite_code}`)
                setCopiedCode(true)
                setTimeout(() => setCopiedCode(false), 2000)
              }}
              className="w-full py-3 rounded-2xl bg-emerald-300 border-[3px] border-[#2C1E14] shadow-[0_3px_0_#2C1E14] active:translate-y-0.5 touch-manipulation font-extrabold flex items-center justify-center gap-2 transition"
              style={{ fontFamily: "'Fredoka', sans-serif" }}
            >
              {copiedCode ? <><Check className="w-4 h-4" /> Copiato per WhatsApp!</> : <><Copy className="w-4 h-4" /> Copia Invito WhatsApp</>}
            </button>
          </div>
        </div>
      )}

      {/* MODAL: PROFILO & LOGOUT */}
      {showProfileModal && profile && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center p-3 sm:p-4">
          <div className="w-full max-w-md bg-white border-[3px] border-[#2C1E14] rounded-3xl p-4 sm:p-5 pb-[max(1.15rem,env(safe-area-inset-bottom))] shadow-[6px_6px_0_#2C1E14] max-h-[88dvh] overflow-y-auto overscroll-contain space-y-3.5">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-lg" style={{ fontFamily: "'Fredoka', sans-serif" }}>Il tuo Profilo</h3>
              <button
                onClick={() => setShowProfileModal(false)}
                className="p-1.5 rounded-xl bg-[#F6EFE0] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {showEnvSwitcher ? (
              <div>
                <label className="text-xs font-extrabold uppercase text-[#6E5643]">Ambiente Attivo</label>
                <div className="grid grid-cols-2 gap-2 mt-1">
                  <button
                    type="button"
                    onClick={() => switchAppMode('scout')}
                    className={`p-2 rounded-xl border-2 border-[#2C1E14] text-xs font-extrabold active:translate-y-0.5 touch-manipulation transition ${
                      isScout ? 'bg-[#FFD43B] shadow-[0_2px_0_#2C1E14]' : 'bg-[#FFFDF7]'
                    }`}
                  >
                    ⚜️ Ambiente Scout
                  </button>
                  <button
                    type="button"
                    onClick={() => switchAppMode('normal')}
                    className={`p-2 rounded-xl border-2 border-[#2C1E14] text-xs font-extrabold active:translate-y-0.5 touch-manipulation transition ${
                      !isScout ? 'bg-[#FFD43B] shadow-[0_2px_0_#2C1E14]' : 'bg-[#FFFDF7]'
                    }`}
                  >
                    😎 Amici & Lavoro
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setShowProfileModal(false)
                  switchAppMode(isScout ? 'normal' : 'scout')
                }}
                className="w-full py-2.5 px-3 rounded-2xl bg-[#FFF9EB] hover:bg-[#FFF3BF] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation text-xs font-extrabold text-[#2C1E14] transition"
              >
                {isScout
                  ? '+ Attiva anche Ambiente Personale (Amici & Lavoro) 😎'
                  : '+ Attiva anche Ambiente Scout (Co.Ca. & Staff) ⚜️'}
              </button>
            )}

            <div>
              <label className="text-xs font-extrabold uppercase text-[#6E5643]">Nome Visualizzato</label>
              <input
                type="text"
                value={profile.display_name}
                onChange={(e) => updateProfileField({ display_name: e.target.value })}
                className="w-full mt-1 px-3 py-2 rounded-xl border-2 border-[#2C1E14] text-base font-bold bg-[#FFFDF7]"
              />
            </div>
            <div>
              <label className="text-xs font-extrabold uppercase text-[#6E5643]">
                Email ({session.user.email})
              </label>
              <div className="flex gap-2 mt-1">
                <input
                  type="email"
                  value={newEmailValue}
                  onChange={(e) => setNewEmailValue(e.target.value)}
                  placeholder="Nuova email..."
                  className="flex-1 min-w-0 px-3 py-2 rounded-xl border-2 border-[#2C1E14] text-base font-bold bg-[#FFFDF7]"
                />
                <button
                  type="button"
                  disabled={savingAuthUpdate || !newEmailValue.trim()}
                  onClick={handleUpdateEmail}
                  className="px-3.5 py-2 rounded-xl bg-[#FFD43B] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation text-xs font-extrabold disabled:opacity-50 shrink-0 transition"
                >
                  Cambia
                </button>
              </div>
            </div>
            <div>
              <label className="text-xs font-extrabold uppercase text-[#6E5643]">Scegli Emoji Avatar</label>
              <div className="grid grid-cols-5 gap-1.5 mt-1 max-h-36 overflow-y-auto p-0.5">
                {AVATARS.map((em) => (
                  <button
                    key={em}
                    onClick={() => updateProfileField({ avatar_emoji: em })}
                    className={`py-1.5 text-xl rounded-xl border-2 border-[#2C1E14] active:translate-y-0.5 touch-manipulation transition ${
                      profile.avatar_emoji === em
                        ? 'bg-[#FFD43B] shadow-[0_2px_0_#2C1E14]'
                        : 'bg-[#FFFDF7]'
                    }`}
                  >
                    {em}
                  </button>
                ))}
              </div>
            </div>
            <button
              onClick={() => supabase.auth.signOut()}
              className="w-full py-2.5 rounded-2xl bg-rose-200 text-[#2C1E14] border-2 border-[#2C1E14] shadow-[0_3px_0_#2C1E14] active:translate-y-0.5 touch-manipulation font-extrabold text-sm flex items-center justify-center gap-2 transition"
            >
              <LogOut className="w-4 h-4" /> Esci dall'account
            </button>
          </div>
        </div>
      )}

      {/* MODAL: CHECK-IN GIORNALIERO & MEDIA MESE */}
      {showDailyCheckin && (
        <DailyCheckinModal
          initialBananas={todayCheckin?.bananas_today ?? profile?.weekly_capacity ?? 16}
          checkins={dailyCheckins}
          mode={appMode}
          onSave={handleSaveDailyCheckin}
          onClose={closeDailyCheckin}
        />
      )}

      {/* MODAL: GUIDA & RECAP */}
      {showGuide && <GuideModal mode={appMode} hasBothEnvs={showEnvSwitcher} onClose={closeGuide} />}
    </div>
  )
}