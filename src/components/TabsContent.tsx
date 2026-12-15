import React, { useState } from 'react'
import {
  Sun, Shield, ShieldOff, Users, Lock, Flame, CheckCircle2, Calendar,
  ChevronUp, ChevronDown, ArrowRightLeft, Trash2, Sparkles, Trophy
} from 'lucide-react'
import { BananaMascot } from './BananaMascot'

export function CampoTab({
  todayCheckin, monthlyAverage, activeBanana, appMode, pokeBanana, poked,
  myStats, activeStaff, activeSpaceMeta, setActiveTab, profile,
  isScout, isCocaSpace, members, memberStatsList, session,
  orphanTasksInActiveSpace, envStaffs, myActiveTasksInEnv, SPACE_META, onUpdateTask, onOpenDailyCheckin
}: any) {
  return (
    <>
      <section className="bg-white border-[3px] border-[#2C1E14] rounded-3xl p-3.5 shadow-[4px_4px_0px_#2C1E14]">
        <div className="flex items-center justify-between gap-1.5 mb-2.5 pb-2 border-b-2 border-dashed border-[#E8DCC4]">
          <button
            onClick={onOpenDailyCheckin}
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
              onClick={onOpenDailyCheckin}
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
            {memberStatsList.map((m: any) => (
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

      {orphanTasksInActiveSpace.length > 0 && (
        <section className="bg-[#FFF4E6] border-[3px] border-[#2C1E14] rounded-3xl p-3.5 shadow-[4px_4px_0px_#2C1E14]">
          <h3 className="font-bold text-sm mb-2 flex items-center gap-1.5" style={{ fontFamily: "'Fredoka', sans-serif" }}>
            <Flame className="w-4 h-4 text-orange-600 shrink-0" /> Orfani in {activeStaff?.name} ({orphanTasksInActiveSpace.length})
          </h3>
          <div className="space-y-1.5">
            {orphanTasksInActiveSpace.slice(0, 3).map((t: any) => (
              <div key={t.id} className="bg-white p-2.5 rounded-2xl border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="font-extrabold text-xs sm:text-sm truncate">{t.title}</p>
                  <p className="text-[11px] font-bold text-[#6E5643]">-{t.bananas} 🍌 {t.due_date ? `• ${t.due_date}` : ''}</p>
                </div>
                <button
                  onClick={() => onUpdateTask(t.id, { assignee_id: session.user.id }, `Preso! (-${t.bananas}🍌) 💪`)}
                  className="px-2.5 py-1.5 rounded-xl bg-[#FFD43B] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation text-xs font-extrabold shrink-0 transition"
                >
                  Prendo io!
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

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
              {myActiveTasksInEnv.slice(0, 3).map((t: any) => {
                const sp = envStaffs.find((s: any) => s.id === t.staff_id)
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
                      onClick={() => onUpdateTask(t.id, { status: 'DONE', completed_at: new Date().toISOString() }, `Fatto! +${t.bananas}🍌 liberate 🎉`)}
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
  )
}

export function MissioniTab({
  SPACE_META, spaceTypeFilter, setSpaceTypeFilter, taskFilter, setTaskFilter,
  filteredTasks, envStaffs, isScout, envMembers, envEvents, activeStaffId,
  session, onUpdateTask, onDeleteTask, onSetPassTask, onToggleSubtask, onAddSubtask
}: any) {
  const [expandedTaskId, setExpandedTaskId] = useState<string | null>(null)
  const [newSubtaskTitle, setNewSubtaskTitle] = useState('')

  return (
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
        filteredTasks.map((t: any) => {
          const assignee = envMembers.find((m: any) => m.user_id === t.assignee_id)
          const ev = envEvents.find((e: any) => e.id === t.event_id)
          const sp = envStaffs.find((s: any) => s.id === t.staff_id)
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
                        onClick={() => onUpdateTask(t.id, { assignee_id: session.user.id }, `Preso! (-${t.bananas}🍌)`)}
                        className="px-2.5 py-1.5 rounded-xl bg-[#FFD43B] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation text-xs font-extrabold transition"
                      >
                        Prendo io!
                      </button>
                    )}
                    <button
                      onClick={() => onUpdateTask(t.id, { status: 'DONE', completed_at: new Date().toISOString() }, `Smaltito! +${t.bananas}🍌 liberate 🎉`)}
                      className="px-2.5 py-1.5 rounded-xl bg-emerald-200 border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation text-xs font-extrabold flex items-center gap-1 transition"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" /> Fatto (+{t.bananas}🍌)
                    </button>
                    {t.staff_id === activeStaffId && (
                      <button
                        onClick={() => onSetPassTask(t)}
                        className="px-2.5 py-1.5 rounded-xl bg-sky-200 border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation text-xs font-extrabold flex items-center gap-1 transition"
                      >
                        <ArrowRightLeft className="w-3.5 h-3.5" /> Passa
                      </button>
                    )}
                  </>
                ) : (
                  <button
                    onClick={() => onUpdateTask(t.id, { status: 'TODO', completed_at: null }, 'Impegno riaperto')}
                    className="px-2.5 py-1.5 rounded-xl bg-amber-200 border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation text-xs font-extrabold transition"
                  >
                    Riapri
                  </button>
                )}
                <button
                  onClick={() => onDeleteTask(t.id)}
                  className="ml-auto p-1.5 rounded-xl bg-rose-100 border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation text-rose-900 transition"
                  title="Elimina"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {isExpanded && (
                <div className="mt-2.5 pt-2.5 border-t-2 border-dashed border-[#E8DCC4] space-y-2">
                  <p className="text-[11px] font-extrabold uppercase text-[#6E5643]">Checklist interna</p>
                  {(t.subtasks || []).map((st: any) => (
                    <label key={st.id} className="flex items-center gap-2 text-xs sm:text-sm font-bold cursor-pointer">
                      <input
                        type="checkbox"
                        checked={st.is_done}
                        onChange={() => onToggleSubtask(st)}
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
                      onClick={() => {
                        onAddSubtask(t.id, newSubtaskTitle)
                        setNewSubtaskTitle('')
                      }}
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
  )
}

export function VitaMiaTab({
  profile, monthlyAverage, myStats, onSyncTodayBananas, onOpenDailyCheckin,
  CHILL_MOMENTS, onApplyChillMoment, activePersonalLoads, onDeleteScleroArea,
  SCLERO_AREAS, onAddScleroArea, onUpdateProfileField, notifPermission,
  onEnableNotifications, onDownloadCalendar
}: any) {
  const [customLoadLabel, setCustomLoadLabel] = useState('')
  const [customLoadBananas, setCustomLoadBananas] = useState(3)
  const [customLoadExpires, setCustomLoadExpires] = useState('')

  return (
    <div className="space-y-3">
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
              onClick={() => onSyncTodayBananas(myStats.effCap - 1)}
              className="w-9 h-9 rounded-xl bg-[#F6EFE0] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation font-black text-lg transition"
            >
              -
            </button>
            <span className="text-xl sm:text-2xl font-black min-w-[66px] text-center" style={{ fontFamily: "'Fredoka', sans-serif" }}>
              {myStats.effCap} 🍌
            </span>
            <button
              type="button"
              onClick={() => onSyncTodayBananas(myStats.effCap + 1)}
              className="w-9 h-9 rounded-xl bg-[#F6EFE0] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation font-black text-lg transition"
            >
              +
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenDailyCheckin}
            className="px-3 py-2 rounded-xl bg-[#FFD43B] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation font-extrabold text-xs shrink-0 transition"
          >
            Preset / Storico 📅
          </button>
        </div>
      </section>

      <section className="bg-emerald-50 border-[3px] border-[#2C1E14] rounded-3xl p-3.5 shadow-[4px_4px_0_#2C1E14] space-y-2">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-bold text-sm flex items-center gap-1.5" style={{ fontFamily: "'Fredoka', sans-serif" }}>
            <Sparkles className="w-4 h-4 text-emerald-700 shrink-0" /> Momenti Tranquilli (+🍌)
          </h3>
          <button
            onClick={() => onSyncTodayBananas(18)}
            className="text-[11px] font-extrabold underline text-emerald-900 shrink-0 touch-manipulation"
          >
            Reset (18🍌)
          </button>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {CHILL_MOMENTS.map((m: any) => (
            <button
              key={m.label}
              onClick={() => onApplyChillMoment(m)}
              className="px-2 py-1.5 rounded-xl bg-white hover:bg-emerald-200 border-2 border-[#2C1E14] text-[11px] font-extrabold shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation flex items-center justify-between gap-1 transition"
            >
              <span className="truncate">{m.emoji} {m.label}</span>
              <span className="text-emerald-700 shrink-0">+{m.bonus}🍌</span>
            </button>
          ))}
        </div>
      </section>

      <section className="bg-rose-50 border-[3px] border-[#2C1E14] rounded-3xl p-3.5 shadow-[4px_4px_0_#2C1E14] space-y-2.5">
        <h3 className="font-bold text-sm" style={{ fontFamily: "'Fredoka', sans-serif" }}>
          🤯 Aree dello Sclero (consumano 🍌)
        </h3>

        {activePersonalLoads.length > 0 && (
          <div className="space-y-1.5">
            {activePersonalLoads.map((l: any) => (
              <div key={l.id} className="p-2 rounded-2xl bg-white border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-extrabold text-[#2C1E14] truncate">{l.label}</p>
                  <p className="text-[11px] font-bold text-rose-700">
                    -{l.bananas} 🍌 {l.expires_at ? `• Fino al ${l.expires_at}` : '• Attivo ora'}
                  </p>
                </div>
                <button
                  onClick={() => onDeleteScleroArea(l.id)}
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
          {SCLERO_AREAS.map((p: any) => (
            <button
              key={p.label}
              onClick={() => onAddScleroArea(`${p.emoji} ${p.label}`, p.bananas)}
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
              onAddScleroArea(customLoadLabel, customLoadBananas, customLoadExpires)
              setCustomLoadLabel('')
              setCustomLoadExpires('')
            }}
            className="w-full py-2 rounded-xl bg-rose-400 text-[#2C1E14] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation text-xs font-extrabold transition"
          >
            + Aggiungi Sclero (-{customLoadBananas}🍌)
          </button>
        </div>
      </section>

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
            onChange={(e) => onUpdateProfileField({ base_life_load: Number(e.target.value) })}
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
                onChange={(e) => onUpdateProfileField({ daily_notif_time: e.target.value })}
                className="px-2.5 py-1.5 rounded-xl border-2 border-[#2C1E14] text-base font-extrabold bg-[#FFFDF7]"
              />
              <button
                type="button"
                onClick={onEnableNotifications}
                className="px-3 py-2 rounded-xl bg-[#FFD43B] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation text-xs font-extrabold transition"
              >
                {notifPermission === 'granted' ? 'Test' : 'Attiva'}
              </button>
            </div>
          </div>
          <button
            type="button"
            onClick={onDownloadCalendar}
            className="w-full py-2 px-3 rounded-xl bg-[#FFF9DB] hover:bg-[#FFF3BF] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation text-xs font-extrabold text-[#2C1E14] transition"
          >
            📅 Aggiungi al Calendario iPhone (suona anche ad app chiusa)
          </button>
        </div>
      </section>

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
            onClick={() => onUpdateProfileField({ privacy_shield: !profile.privacy_shield })}
            className={`px-3.5 py-2 rounded-2xl border-2 border-[#2C1E14] font-extrabold text-xs shadow-[0_3px_0_#2C1E14] active:translate-y-0.5 touch-manipulation shrink-0 transition ${
              profile.privacy_shield ? 'bg-indigo-600 text-white' : 'bg-white text-[#2C1E14]'
            }`}
          >
            {profile.privacy_shield ? 'ON 🛡️' : 'OFF'}
          </button>
        </div>
      </section>
    </div>
  )
}

export function GruppoTab({
  activeStaff, isScout, isCocaSpace, topKing, envStaffs, memberStatsList, activeSpaceMeta
}: any) {
  return (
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
          memberStatsList.map((m: any) => (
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
  )
}
