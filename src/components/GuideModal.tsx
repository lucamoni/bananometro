import React, { useState } from 'react'
import { X } from 'lucide-react'
import { BananaMascot } from './BananaMascot'

export function GuideModal({ mode = 'scout', hasBothEnvs = false, onClose }: any) {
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
