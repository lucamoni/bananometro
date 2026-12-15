import React, { useState } from 'react'
import { X, Check, Copy, LogOut } from 'lucide-react'
import { supabase } from '../supabaseClient'
import { shareOrCopyInvite } from '../services/platform'

export function NewTaskModal({
  isScout, envStaffs, envMembers, envEvents, activeStaffId,
  session, profile, SPACE_META, taskForm, setTaskForm, onSubmit, onClose
}: any) {
  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center p-3 sm:p-4">
      <form onSubmit={onSubmit} className="w-full max-w-md bg-white border-[3px] border-[#2C1E14] rounded-3xl p-4 sm:p-5 pb-[max(1.15rem,env(safe-area-inset-bottom))] shadow-[6px_6px_0_#2C1E14] max-h-[88dvh] overflow-y-auto overscroll-contain space-y-2.5">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-lg" style={{ fontFamily: "'Fredoka', sans-serif" }}>
            Nuovo Impegno 🍌
          </h3>
          <button
            type="button"
            onClick={onClose}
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
            {envStaffs.map((s: any) => {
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
          placeholder={isScout ? 'Es. Organizzare cambusa / Pullman...' : 'Es. Prenotare pizzeria / Slide...'}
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
              .filter((m: any) => m.user_id !== session.user.id)
              .map((m: any) => (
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
            .filter((ev: any) => ev.staff_id === (taskForm.staff_id || activeStaffId))
            .map((ev: any) => (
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
  )
}

export function PassTaskModal({ passTask, activeStaff, memberStatsList, onUpdateTask, onClose }: any) {
  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center p-3 sm:p-4">
      <div className="w-full max-w-md bg-white border-[3px] border-[#2C1E14] rounded-3xl p-4 sm:p-5 pb-[max(1.15rem,env(safe-area-inset-bottom))] shadow-[6px_6px_0_#2C1E14] max-h-[88dvh] overflow-y-auto overscroll-contain space-y-3">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-lg" style={{ fontFamily: "'Fredoka', sans-serif" }}>Passa l'Impegno 🤝</h3>
          <button
            onClick={onClose}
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
            onClick={() => { onUpdateTask(passTask.id, { assignee_id: null }, 'Rimesso tra gli Orfani'); onClose() }}
            className="w-full p-3 rounded-2xl bg-[#FFF4E6] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation text-left text-sm font-extrabold transition"
          >
            ❓ Rimetti nel pool comune (Orfano)
          </button>
          {memberStatsList.map((m: any) => (
            <button
              key={m.user_id}
              onClick={() => { onUpdateTask(passTask.id, { assignee_id: m.user_id }, `Passato a ${m.display_name}!`); onClose() }}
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
  )
}

export function StaffModal({
  isScout, SPACE_META, newStaffType, setNewStaffType, newStaffName, setNewStaffName,
  joinCode, setJoinCode, showEnvSwitcher, onCreateStaff, onJoinStaff, onSwitchMode, onClose
}: any) {
  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center p-3 sm:p-4">
      <div className="w-full max-w-md bg-white border-[3px] border-[#2C1E14] rounded-3xl p-4 sm:p-5 pb-[max(1.15rem,env(safe-area-inset-bottom))] shadow-[6px_6px_0_#2C1E14] max-h-[88dvh] overflow-y-auto overscroll-contain space-y-3.5">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-lg" style={{ fontFamily: "'Fredoka', sans-serif" }}>
            {isScout ? 'Spazi Scout ⚜️' : 'I tuoi Gruppi 😎'}
          </h3>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-[#F6EFE0] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <form onSubmit={onCreateStaff} className="space-y-2.5">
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
          <form onSubmit={onJoinStaff} className="space-y-2">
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
                onClose()
                onSwitchMode(isScout ? 'normal' : 'scout')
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
  )
}

export function InviteModal({ activeStaff, inviteLink, onClose }: any) {
  const [copiedCode, setCopiedCode] = useState(false)

  const handleCopy = async () => {
    const res = await shareOrCopyInvite(
      `Invito a ${activeStaff.name}`,
      `Unisciti a "${activeStaff.name}" su Bananometro! 🍌\nCodice: ${activeStaff.invite_code}`,
      inviteLink
    )
    if (res === 'copied') {
      setCopiedCode(true)
      setTimeout(() => setCopiedCode(false), 2000)
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center p-3 sm:p-4">
      <div className="w-full max-w-md bg-white border-[3px] border-[#2C1E14] rounded-3xl p-4 sm:p-5 pb-[max(1.15rem,env(safe-area-inset-bottom))] shadow-[6px_6px_0_#2C1E14] max-h-[88dvh] overflow-y-auto overscroll-contain space-y-3 text-center">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-lg truncate" style={{ fontFamily: "'Fredoka', sans-serif" }}>
            Invita in {activeStaff.name} 📲
          </h3>
          <button
            onClick={onClose}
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
          onClick={handleCopy}
          className="w-full py-3 rounded-2xl bg-emerald-300 border-[3px] border-[#2C1E14] shadow-[0_3px_0_#2C1E14] active:translate-y-0.5 touch-manipulation font-extrabold flex items-center justify-center gap-2 transition"
          style={{ fontFamily: "'Fredoka', sans-serif" }}
        >
          {copiedCode ? <><Check className="w-4 h-4" /> Copiato per WhatsApp!</> : <><Copy className="w-4 h-4" /> Copia Invito WhatsApp</>}
        </button>
      </div>
    </div>
  )
}

export function ProfileModal({
  profile, session, isScout, showEnvSwitcher, AVATARS,
  onSwitchMode, onUpdateProfile, onShowToast, onClose
}: any) {
  const [newEmailValue, setNewEmailValue] = useState('')
  const [savingAuthUpdate, setSavingAuthUpdate] = useState(false)

  const handleUpdateEmail = async () => {
    const trimmed = newEmailValue.trim()
    if (!trimmed || trimmed === session?.user?.email) return
    setSavingAuthUpdate(true)
    const { error } = await supabase.auth.updateUser({ email: trimmed })
    setSavingAuthUpdate(false)
    if (error) {
      onShowToast(`Errore: ${error.message}`)
    } else {
      setNewEmailValue('')
      onShowToast('Controlla la nuova email per confermare il cambio! 📬')
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center p-3 sm:p-4">
      <div className="w-full max-w-md bg-white border-[3px] border-[#2C1E14] rounded-3xl p-4 sm:p-5 pb-[max(1.15rem,env(safe-area-inset-bottom))] shadow-[6px_6px_0_#2C1E14] max-h-[88dvh] overflow-y-auto overscroll-contain space-y-3.5">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-lg" style={{ fontFamily: "'Fredoka', sans-serif" }}>Il tuo Profilo</h3>
          <button
            onClick={onClose}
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
                onClick={() => onSwitchMode('scout')}
                className={`p-2 rounded-xl border-2 border-[#2C1E14] text-xs font-extrabold active:translate-y-0.5 touch-manipulation transition ${
                  isScout ? 'bg-[#FFD43B] shadow-[0_2px_0_#2C1E14]' : 'bg-[#FFFDF7]'
                }`}
              >
                ⚜️ Ambiente Scout
              </button>
              <button
                type="button"
                onClick={() => onSwitchMode('normal')}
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
              onClose()
              onSwitchMode(isScout ? 'normal' : 'scout')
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
            onChange={(e) => onUpdateProfile({ display_name: e.target.value })}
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
            {AVATARS.map((em: string) => (
              <button
                key={em}
                onClick={() => onUpdateProfile({ avatar_emoji: em })}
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
  )
}
