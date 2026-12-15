import React, { useState, useMemo } from 'react'
import { Sun, X, BarChart3, Loader2 } from 'lucide-react'
import { DAILY_PRESETS, getMoodForBananas } from '../constants/gameData'
import { BananaMascot } from './BananaMascot'

export function DailyCheckinModal({ initialBananas, checkins, mode = 'scout', onSave, onClose }: any) {
  const [bananas, setBananas] = useState(initialBananas || 16)
  const [saving, setSaving] = useState(false)

  const todayStr = new Date().toISOString().slice(0, 10)
  const monthPrefix = todayStr.slice(0, 7)

  const monthlyStats = useMemo(() => {
    const otherDays = checkins.filter(
      (c: any) => c.checkin_date.startsWith(monthPrefix) && c.checkin_date !== todayStr
    )
    const allValues = [...otherDays.map((c: any) => c.bananas_today), bananas]
    const avg = (allValues.reduce((s: number, v: number) => s + v, 0) / allValues.length).toFixed(1)
    return { avg, daysCount: allValues.length }
  }, [checkins, monthPrefix, todayStr, bananas])

  const last7Days = useMemo(() => {
    const days = []
    const dayLetters = ['D', 'L', 'M', 'M', 'G', 'V', 'S']
    for (let i = 6; i >= 0; i--) {
      const d = new Date()
      d.setDate(d.getDate() - i)
      const iso = d.toISOString().slice(0, 10)
      const found = checkins.find((c: any) => c.checkin_date === iso)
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
            onClick={() => setBananas((b: number) => Math.max(0, b - 1))}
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
            onClick={() => setBananas((b: number) => Math.min(40, b + 1))}
            className="w-10 h-10 rounded-xl bg-white border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation font-black text-xl transition"
          >
            +
          </button>
        </div>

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
