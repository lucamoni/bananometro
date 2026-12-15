import React, { useState, useEffect, useMemo, useCallback } from 'react'
import {
  Plus, Share2, Bell, BellRing, BellOff, FolderPlus, HelpCircle, Loader2,
  Compass, ScrollText, Heart, Trophy
} from 'lucide-react'
import { supabase } from './supabaseClient'
import {
  AVATARS_SCOUT, AVATARS_NORMAL, SPACE_META_BY_MODE,
  getScleroAreas, getChillMoments, SARCASTIC_TIPS_SCOUT, SARCASTIC_TIPS_NORMAL,
  ANNOYED_POKES, getEffectiveCapacity, getMoodForBananas, getRemainingStatus,
  getPersonalizedPhrases
} from './constants/gameData'
import {
  storage, getNotifyPermission, requestNotifyPermission,
  sendAppNotification, openDailyCalendarReminder,
  subscribeDeviceToWebPush, unsubscribeDeviceFromWebPush
} from './services/platform'
import { useRealtimeSync } from './hooks/useRealtimeSync'
import { BananaMascot, EmojiConfetti } from './components/BananaMascot'
import { AuthScreen, ResetPasswordScreen } from './components/AuthScreen'
import { DailyCheckinModal } from './components/DailyCheckinModal'
import { GuideModal } from './components/GuideModal'
import {
  NewTaskModal, PassTaskModal, StaffModal, InviteModal, ProfileModal
} from './components/AppModals'
import { CampoTab, MissioniTab, VitaMiaTab, GruppoTab } from './components/TabsContent'

export default function BananometroApp() {
  const [session, setSession] = useState<any>(null)
  const [authReady, setAuthReady] = useState(false)

  // Dati reali da Supabase
  const [profile, setProfile] = useState<any>(null)
  const [personalLoads, setPersonalLoads] = useState<any[]>([])
  const [dailyCheckins, setDailyCheckins] = useState<any[]>([])
  const [staffs, setStaffs] = useState<any[]>([])
  const [activeStaffId, setActiveStaffId] = useState<string | null>(null)
  const [members, setMembers] = useState<any[]>([])
  const [envMembers, setEnvMembers] = useState<any[]>([])
  const [events, setEvents] = useState<any[]>([])
  const [allTasks, setAllTasks] = useState<any[]>([])
  const [loadingData, setLoadingData] = useState(false)

  // Ambienti sbloccati manualmente dall'utente
  const [unlockedModes, setUnlockedModes] = useState<string[]>([])

  // UI, Reazioni & Notifiche
  const [activeTab, setActiveTab] = useState('campo')
  const [taskFilter, setTaskFilter] = useState('mine')
  const [spaceTypeFilter, setSpaceTypeFilter] = useState('all')
  const [toast, setToast] = useState<string | null>(null)
  const [poked, setPoked] = useState(false)
  const [pokeStreak, setPokeStreak] = useState(0)
  const [reaction, setReaction] = useState<{ mood: string; text: string } | null>(null)
  const [confettiEmojis, setConfettiEmojis] = useState<string[] | null>(null)

  const [notifPermission, setNotifPermission] = useState(getNotifyPermission)
  const [notifMuted, setNotifMuted] = useState(
    () => storage.get('bananometro_notif_muted') === 'true'
  )
  const notificationsActive = notifPermission === 'granted' && !notifMuted

  // Modali
  const [showNewTask, setShowNewTask] = useState(false)
  const [showStaffModal, setShowStaffModal] = useState(false)
  const [showInviteModal, setShowInviteModal] = useState(false)
  const [passTask, setPassTask] = useState<any>(null)
  const [showProfileModal, setShowProfileModal] = useState(false)
  const [showGuide, setShowGuide] = useState(false)
  const [showDailyCheckin, setShowDailyCheckin] = useState(false)

  // Recupero password / invito
  const [isRecoveryFlow, setIsRecoveryFlow] = useState(() => {
    if (typeof window === 'undefined') return false
    const fullUrl = window.location.search + window.location.hash
    return fullUrl.includes('recovery=1') || fullUrl.includes('type=recovery') || fullUrl.includes('type=invite')
  })
  const [recoveryError, setRecoveryError] = useState<string | null>(null)

  // Form states
  const [newStaffName, setNewStaffName] = useState('')
  const [newStaffType, setNewStaffType] = useState('coca')
  const [joinCode, setJoinCode] = useState('')
  const [taskForm, setTaskForm] = useState({
    staff_id: '',
    title: '',
    bananas: 2,
    due_date: '',
    assignee_id: '',
    event_id: '',
    new_event_title: '',
  })

  const showToast = (msg: string) => {
    setToast(msg)
    setTimeout(() => setToast(null), 3000)
  }

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const tokenHash = params.get('token_hash')
    const type = params.get('type')
    const join = params.get('join')

    if (join) {
      storage.set('bananometro_pending_join', join.toUpperCase())
      setJoinCode(join.toUpperCase())
      window.history.replaceState({}, '', window.location.pathname)
    }

    if (tokenHash && (type === 'recovery' || type === 'invite')) {
      setIsRecoveryFlow(true)
      supabase.auth.verifyOtp({ token_hash: tokenHash, type: type as any }).then(({ data, error }) => {
        window.history.replaceState({}, '', window.location.pathname)
        if (error) {
          setRecoveryError('Questo link è scaduto o è già stato usato. Torna al login e chiedine uno nuovo.')
        } else if (data?.session) {
          setSession(data.session)
        }
        setAuthReady(true)
      })
    } else if (tokenHash && (type === 'signup' || type === 'email')) {
      supabase.auth.verifyOtp({ token_hash: tokenHash, type: type as any }).then(({ data, error }) => {
        window.history.replaceState({}, '', window.location.pathname)
        if (data?.session) {
          setSession(data.session)
          showToast('Email confermata! Benvenuto su Bananometro 🍌')
        } else if (error) {
          showToast('Email già confermata! Accedi con email e password 🍌')
        }
        setAuthReady(true)
      })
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

  useEffect(() => {
    if (!session?.user) return
    const saved = storage.getJson<string[]>(`bananometro_unlocked_${session.user.id}`, [])
    if (Array.isArray(saved)) setUnlockedModes(saved)
  }, [session])

  const unlockModeForUser = useCallback((modeToUnlock: string) => {
    if (!session?.user) return
    setUnlockedModes((prev) => {
      if (prev.includes(modeToUnlock)) return prev
      const next = [...prev, modeToUnlock]
      storage.setJson(`bananometro_unlocked_${session.user.id}`, next)
      return next
    })
  }, [session])

  const appMode = profile?.app_mode || storage.get('bananometro_selected_mode') || 'normal'
  const isScout = appMode === 'scout'
  const SPACE_META = SPACE_META_BY_MODE[appMode] || SPACE_META_BY_MODE.normal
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

  const fetchActiveSpaceOverview = useCallback(async (staffId: string | null) => {
    if (!staffId) {
      setMembers([])
      return
    }
    const { data: overview } = await supabase.rpc('get_staff_load_overview', { p_staff_id: staffId })
    setMembers(overview || [])
  }, [])

  const fetchAllData = useCallback(async (silent = false) => {
    if (!session?.user) return
    if (!silent) setLoadingData(true)
    const uid = session.user.id

    let joinedSpaceId: string | null = null
    const pendingJoin = storage.get('bananometro_pending_join') || session.user.user_metadata?.pending_join
    if (pendingJoin) {
      storage.remove('bananometro_pending_join')
      if (session.user.user_metadata?.pending_join) {
        supabase.auth.updateUser({ data: { pending_join: null } })
      }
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
    let resolvedMode = prof?.app_mode || (metaMode === 'scout' || metaMode === 'normal' ? metaMode : 'normal')
    const chosenAtLogin = storage.get('bananometro_selected_mode')
    if (joinedSpaceId && myStaffs) {
      const joinedSpace = myStaffs.find((s: any) => s.id === joinedSpaceId)
      if (joinedSpace?.app_mode) resolvedMode = joinedSpace.app_mode
    } else if (chosenAtLogin === 'scout' || chosenAtLogin === 'normal') {
      resolvedMode = chosenAtLogin
    }
    if (chosenAtLogin) storage.remove('bananometro_selected_mode')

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

    const modeStaffs = (myStaffs || []).filter((s: any) => (s.app_mode || 'normal') === resolvedMode)
    const nextStaffId = joinedSpaceId
      ? joinedSpaceId
      : (activeStaffId && modeStaffs.some((s: any) => s.id === activeStaffId)
          ? activeStaffId
          : (modeStaffs[0]?.id || null))

    setActiveStaffId(nextStaffId)
    if (nextStaffId) {
      await fetchActiveSpaceOverview(nextStaffId)
    }

    if (!silent) setLoadingData(false)
  }, [session, activeStaffId, fetchActiveSpaceOverview])

  useEffect(() => {
    if (session?.user) fetchAllData(false)
  }, [session?.user]) // eslint-disable-line react-hooks/exhaustive-deps

  const handleRealtimeRefresh = useCallback(() => {
    fetchAllData(true)
    if (session?.user) {
      supabase.rpc('get_env_members', { p_app_mode: appMode }).then(({ data }) => {
        setEnvMembers(data || [])
      })
    }
  }, [fetchAllData, session?.user, appMode])

  useRealtimeSync(session?.user?.id, handleRealtimeRefresh)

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

  useEffect(() => {
    if (activeStaffId) fetchActiveSpaceOverview(activeStaffId)
    else setMembers([])
  }, [activeStaffId, fetchActiveSpaceOverview])

  const triggerConfetti = (set?: string[]) => {
    const defaultSet = isScout
      ? ['🍌', '🎉', '✨', '🏕️', '🍌', '🔥', '⭐', '🍌', '🌲', '🙌']
      : ['🍌', '🎉', '✨', '🥳', '🍌', '🔥', '⭐', '🍌', '🍻', '🙌']
    setConfettiEmojis(set || defaultSet)
    setTimeout(() => setConfettiEmojis(null), 1900)
  }

  const setBananaReaction = (mood: string, text: string) => {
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
      return
    }
    const customPool = getPersonalizedPhrases({
      userId: session?.user?.id || '',
      displayName: profile?.display_name,
      isScout,
      spaceName: activeStaff?.name,
      spaceType: activeStaff?.space_type,
      remaining: myStats.remaining,
      effCap: myStats.effCap,
      members: memberStatsList,
      myTasks: myActiveTasksInEnv,
      orphanTasks: orphanTasksInActiveSpace,
      todayStr,
    })
    // Pesca 50% dalle frasi personalizzate gruppo/utente e 50% dal repertorio ampliato
    const useCustom = customPool.length > 0 && Math.random() < 0.5
    const source = useCustom ? customPool : SARCASTIC_TIPS
    const tip = source[Math.floor(Math.random() * source.length)]
    setBananaReaction(tip.mood, tip.text)
  }

  // ==========================================
  // GESTIONE NOTIFICHE PUSH (ON / OFF)
  // ==========================================
  useEffect(() => {
    if (session?.user?.id && getNotifyPermission() === 'granted' && !notifMuted) {
      subscribeDeviceToWebPush(session.user.id)
    }
  }, [session?.user?.id, notifMuted])

  const enableNotifications = async () => {
    const perm = await requestNotifyPermission()
    setNotifPermission(perm)
    if (perm === 'unsupported') {
      showToast('Su iPhone aggiungi prima l’app alla Home per le notifiche 📲')
      return
    }
    if (perm === 'granted') {
      storage.remove('bananometro_notif_muted')
      setNotifMuted(false)
      const subRes = await subscribeDeviceToWebPush(session.user.id)
      if (!subRes.ok) {
        showToast(`⚠️ ${subRes.reason}`)
        return
      }
      await sendAppNotification(
        '🍌 Check-in Banane attivo!',
        `Ciao ${profile?.display_name || ''}! Riceverai la notifica alle ${profile?.daily_notif_time || '08:30'} anche ad app chiusa.`,
        () => setShowDailyCheckin(true)
      )
      setBananaReaction('party', 'Notifiche attive! Riceverai il promemoria anche ad app chiusa 🔔😏')
      showToast('Notifiche attivate! 🔔')
    } else {
      showToast('Notifiche bloccate nelle impostazioni del telefono')
    }
  }

  const toggleNotifications = async () => {
    if (notificationsActive) {
      storage.set('bananometro_notif_muted', 'true')
      setNotifMuted(true)
      if (session?.user?.id) {
        await unsubscribeDeviceFromWebPush(session.user.id)
      }
      setBananaReaction('zen', 'Notifiche silenziate! Nessuno ti disturberà 🔕🌴')
      showToast('Notifiche disattivate 🔕')
    } else {
      await enableNotifications()
    }
  }

  useEffect(() => {
    if (!session?.user || !profile || notifMuted) return
    const checkReminder = () => {
      if (getNotifyPermission() !== 'granted' || notifMuted) return
      const notifTime = profile.daily_notif_time || '08:30'
      const notifKey = `bananometro_notified_${todayStr}_${notifTime}`
      if (storage.get(notifKey)) return

      const [hh, mm] = notifTime.split(':').map(Number)
      const now = new Date()
      if (now.getHours() > hh || (now.getHours() === hh && now.getMinutes() >= mm)) {
        storage.set(notifKey, 'true')
        sendAppNotification(
          todayCheckin ? '🍌 Promemoria Bananometro!' : '🍌 Buongiorno! Quante banane hai oggi?',
          todayCheckin
            ? `Hai dichiarato ${todayCheckin.bananas_today}🍌 oggi. Controlla il tuo casco!`
            : 'Tocca qui per fare il check-in in 2 secondi e aggiornare la tua media del mese!',
          () => setShowDailyCheckin(true)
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
  }, [session, profile, todayCheckin, todayStr, notifMuted])

  useEffect(() => {
    if (!session?.user || isRecoveryFlow || loadingData || !profile) return
    const seenGuide = storage.get('bananometro_guide_seen')
    if (!seenGuide) {
      setShowGuide(true)
      return
    }
    const skippedToday = storage.get(`bananometro_checkin_prompt_${todayStr}`)
    if (!todayCheckin && !skippedToday) {
      setShowDailyCheckin(true)
    }
  }, [session, isRecoveryFlow, loadingData, profile, todayCheckin, todayStr])

  const closeGuide = () => {
    storage.set('bananometro_guide_seen', 'true')
    setShowGuide(false)
    if (!todayCheckin) setShowDailyCheckin(true)
  }

  const closeDailyCheckin = () => {
    storage.set(`bananometro_checkin_prompt_${todayStr}`, 'true')
    setShowDailyCheckin(false)
  }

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
  // AZIONI DATABASE
  // ==========================================
  const syncTodayBananas = async (nextBananas: number, customMood: string | null = null) => {
    if (!session?.user || !profile) return
    const uid = session.user.id
    const clamped = Math.max(0, Math.min(40, Number(nextBananas)))
    const mood = customMood || getMoodForBananas(clamped)
    const energy = clamped <= 11 ? 'low' : clamped >= 26 ? 'high' : 'normal'

    setProfile((prev: any) => (prev ? { ...prev, weekly_capacity: clamped, energy_level: energy } : prev))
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

  const handleSaveDailyCheckin = async (bananasToday: number, mood: string) => {
    await syncTodayBananas(bananasToday, mood)
    storage.set(`bananometro_checkin_prompt_${todayStr}`, 'true')
    setShowDailyCheckin(false)
    setBananaReaction(mood, `Check-in salvato: oggi hai ${bananasToday}🍌 nel casco! Vediamo di farle durare 😏`)
    showToast(`Check-in di oggi salvato: ${bananasToday} 🍌!`)
  }

  const updateProfileField = async (patch: any) => {
    if (!profile) return
    setProfile({ ...profile, ...patch })
    await supabase.from('profiles').update(patch).eq('id', profile.id)
    if (activeStaffId) fetchActiveSpaceOverview(activeStaffId)
  }

  const switchAppMode = async (newMode: string) => {
    unlockModeForUser(appMode)
    unlockModeForUser(newMode)
    if (newMode === appMode) return
    setReaction(null)
    setSpaceTypeFilter('all')
    await updateProfileField({ app_mode: newMode })
    showToast(newMode === 'scout' ? 'Passato all’Ambiente Scout ⚜️' : 'Passato ad Amici & Lavoro 😎')
  }

  const addScleroArea = async (label: string, bananas: number, expires_at = '') => {
    if (!session?.user || !label.trim()) return
    const { error } = await supabase.from('personal_loads').insert({
      user_id: session.user.id,
      label: label.trim(),
      bananas: Number(bananas),
      expires_at: expires_at || null,
      is_active: true,
    })
    if (!error) {
      await fetchAllData(true)
      setBananaReaction('crying', `Oof! "${label.trim()}" ti ha ciucciato -${bananas}🍌. Chiuditi sotto le coperte! 🛌`)
      showToast(`-${bananas} 🍌 prese da "${label.trim()}" 🤯`)
    }
  }

  const deleteScleroArea = async (id: string) => {
    await supabase.from('personal_loads').delete().eq('id', id)
    setPersonalLoads((prev) => prev.filter((l) => l.id !== id))
    if (activeStaffId) fetchActiveSpaceOverview(activeStaffId)
    setBananaReaction('zen', 'Sclero archiviato! Senti come tornano le banane?! 🌴✨')
    showToast('Sclero rimosso! Banane recuperate 🍃')
  }

  const applyChillMoment = async (moment: any) => {
    if (!profile) return
    const nextCap = Math.min(40, myStats.effCap + moment.bonus)
    await syncTodayBananas(nextCap, 'zen')
    triggerConfetti([moment.emoji, '🍌', '✨', '🌴', '🧘', moment.emoji, '💛', '🍌', '✨', '😌'])
    setBananaReaction('zen', `${moment.emoji} ${moment.label}! Ricaricate +${moment.bonus}🍌 di voglia di vivere!`)
    showToast(`+${moment.bonus} 🍌 ricaricate! ${moment.emoji}`)
  }

  const handleCreateStaff = async (e: React.FormEvent) => {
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
    await fetchAllData(true)
    if (createdId) setActiveStaffId(createdId)
    setBananaReaction(
      'party',
      isScout
        ? 'Nuovo spazio Scout creato! Buona Caccia ⚜️'
        : 'Nuovo gruppo creato! Pronti a dividere gli sbatti 😎'
    )
    showToast('Spazio creato! 🎉')
  }

  const handleJoinStaff = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!joinCode.trim()) return
    const { data: staffId, error } = await supabase.rpc('join_staff_by_code', { p_code: joinCode.trim() })
    if (error) {
      showToast('Codice non valido! Controllalo con il gruppo.')
      return
    }
    setJoinCode('')
    setShowStaffModal(false)
    await fetchAllData(true)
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

  const handleCreateTask = async (e: React.FormEvent) => {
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
      await fetchAllData(true)
      setBananaReaction('smug', 'Nuovo impegno piazzato! Vediamo chi sacrifica le sue banane 😏🍌')
      showToast('Nuovo impegno aggiunto! 🍌')
    }
  }

  const updateTask = async (taskId: string, patch: any, toastMsg?: string) => {
    await supabase.from('tasks').update(patch).eq('id', taskId)
    await fetchAllData(true)
    if (patch.status === 'DONE') {
      triggerConfetti()
      setBananaReaction('party', 'MIRACOLO! Impegno smaltito, ti sei ripreso le tue banane! 🎉🍌')
    } else if (patch.assignee_id === session?.user?.id) {
      setBananaReaction('smug', 'Eroe nazionale o masochista? Comunque rispetto massimo! 🫡🍌')
    }
    if (toastMsg) showToast(toastMsg)
  }

  const deleteTask = async (taskId: string) => {
    await supabase.from('tasks').delete().eq('id', taskId)
    await fetchAllData(true)
    showToast('Impegno eliminato')
  }

  const toggleSubtask = async (subtask: any) => {
    await supabase.from('subtasks').update({ is_done: !subtask.is_done }).eq('id', subtask.id)
    await fetchAllData(true)
  }

  const addSubtask = async (taskId: string, title: string) => {
    if (!title.trim()) return
    await supabase.from('subtasks').insert({ task_id: taskId, title: title.trim() })
    await fetchAllData(true)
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
    const customPool = getPersonalizedPhrases({
      userId: session?.user?.id || '',
      displayName: profile?.display_name,
      isScout,
      spaceName: activeStaff?.name,
      spaceType: activeStaff?.space_type,
      remaining: myStats.remaining,
      effCap: myStats.effCap,
      members: memberStatsList,
      myTasks: myActiveTasksInEnv,
      orphanTasks: orphanTasksInActiveSpace,
      todayStr,
    })
    if (customPool.length > 0) {
      return customPool[0]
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

      {toast && (
        <div className="fixed top-[max(0.75rem,env(safe-area-inset-top))] left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-sm text-center bg-[#2C1E14] text-[#FFD43B] px-4 py-2 rounded-2xl border-2 border-[#FFD43B] shadow-[0_4px_0_#2C1E14] font-extrabold text-xs sm:text-sm animate-bounce">
          {toast}
        </div>
      )}

      {/* HEADER */}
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
                onClick={toggleNotifications}
                className={`w-8 h-8 rounded-xl border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] active:translate-y-0.5 touch-manipulation flex items-center justify-center transition ${
                  notificationsActive ? 'bg-amber-200' : 'bg-white text-[#6E5643]'
                }`}
                title={notificationsActive ? 'Disattiva notifiche' : 'Attiva notifiche'}
              >
                {notificationsActive ? <BellRing className="w-3.5 h-3.5" /> : <BellOff className="w-3.5 h-3.5" />}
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

        {activeTab === 'campo' && (
          <CampoTab
            todayCheckin={todayCheckin}
            monthlyAverage={monthlyAverage}
            activeBanana={activeBanana}
            appMode={appMode}
            pokeBanana={pokeBanana}
            poked={poked}
            myStats={myStats}
            activeStaff={activeStaff}
            activeSpaceMeta={activeSpaceMeta}
            setActiveTab={setActiveTab}
            profile={profile}
            isScout={isScout}
            isCocaSpace={isCocaSpace}
            members={members}
            memberStatsList={memberStatsList}
            session={session}
            orphanTasksInActiveSpace={orphanTasksInActiveSpace}
            envStaffs={envStaffs}
            myActiveTasksInEnv={myActiveTasksInEnv}
            SPACE_META={SPACE_META}
            onUpdateTask={updateTask}
            onOpenDailyCheckin={() => setShowDailyCheckin(true)}
          />
        )}

        {activeTab === 'missioni' && (
          <MissioniTab
            SPACE_META={SPACE_META}
            spaceTypeFilter={spaceTypeFilter}
            setSpaceTypeFilter={setSpaceTypeFilter}
            taskFilter={taskFilter}
            setTaskFilter={setTaskFilter}
            filteredTasks={filteredTasks}
            envStaffs={envStaffs}
            isScout={isScout}
            envMembers={envMembers}
            envEvents={envEvents}
            activeStaffId={activeStaffId}
            session={session}
            onUpdateTask={updateTask}
            onDeleteTask={deleteTask}
            onSetPassTask={setPassTask}
            onToggleSubtask={toggleSubtask}
            onAddSubtask={addSubtask}
          />
        )}

        {activeTab === 'vitamia' && profile && (
          <VitaMiaTab
            profile={profile}
            monthlyAverage={monthlyAverage}
            myStats={myStats}
            onSyncTodayBananas={syncTodayBananas}
            onOpenDailyCheckin={() => setShowDailyCheckin(true)}
            CHILL_MOMENTS={CHILL_MOMENTS}
            onApplyChillMoment={applyChillMoment}
            activePersonalLoads={activePersonalLoads}
            onDeleteScleroArea={deleteScleroArea}
            SCLERO_AREAS={SCLERO_AREAS}
            onAddScleroArea={addScleroArea}
            onUpdateProfileField={updateProfileField}
            notifPermission={notificationsActive ? 'granted' : 'default'}
            onEnableNotifications={enableNotifications}
            onDownloadCalendar={() => openDailyCalendarReminder(profile.daily_notif_time || '08:30')}
          />
        )}

        {activeTab === 'staff' && (
          <GruppoTab
            activeStaff={activeStaff}
            isScout={isScout}
            isCocaSpace={isCocaSpace}
            topKing={topKing}
            envStaffs={envStaffs}
            memberStatsList={memberStatsList}
            activeSpaceMeta={activeSpaceMeta}
          />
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

      {/* MODALI */}
      {showNewTask && envStaffs.length > 0 && (
        <NewTaskModal
          isScout={isScout}
          envStaffs={envStaffs}
          envMembers={envMembers}
          envEvents={envEvents}
          activeStaffId={activeStaffId}
          session={session}
          profile={profile}
          SPACE_META={SPACE_META}
          taskForm={taskForm}
          setTaskForm={setTaskForm}
          onSubmit={handleCreateTask}
          onClose={() => setShowNewTask(false)}
        />
      )}

      {passTask && (
        <PassTaskModal
          passTask={passTask}
          activeStaff={activeStaff}
          memberStatsList={memberStatsList}
          onUpdateTask={updateTask}
          onClose={() => setPassTask(null)}
        />
      )}

      {showStaffModal && (
        <StaffModal
          isScout={isScout}
          SPACE_META={SPACE_META}
          newStaffType={newStaffType}
          setNewStaffType={setNewStaffType}
          newStaffName={newStaffName}
          setNewStaffName={setNewStaffName}
          joinCode={joinCode}
          setJoinCode={setJoinCode}
          showEnvSwitcher={showEnvSwitcher}
          onCreateStaff={handleCreateStaff}
          onJoinStaff={handleJoinStaff}
          onSwitchMode={switchAppMode}
          onClose={() => setShowStaffModal(false)}
        />
      )}

      {showInviteModal && activeStaff && (
        <InviteModal
          activeStaff={activeStaff}
          inviteLink={inviteLink}
          onClose={() => setShowInviteModal(false)}
        />
      )}

      {showProfileModal && profile && (
        <ProfileModal
          profile={profile}
          session={session}
          isScout={isScout}
          showEnvSwitcher={showEnvSwitcher}
          AVATARS={AVATARS}
          onSwitchMode={switchAppMode}
          onUpdateProfile={updateProfileField}
          onShowToast={showToast}
          onClose={() => setShowProfileModal(false)}
        />
      )}

      {showDailyCheckin && (
        <DailyCheckinModal
          initialBananas={todayCheckin?.bananas_today ?? profile?.weekly_capacity ?? 16}
          checkins={dailyCheckins}
          mode={appMode}
          onSave={handleSaveDailyCheckin}
          onClose={closeDailyCheckin}
        />
      )}

      {showGuide && <GuideModal mode={appMode} hasBothEnvs={showEnvSwitcher} onClose={closeGuide} />}
    </div>
  )
}