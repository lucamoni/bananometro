import { useEffect, useRef } from 'react'
import { supabase } from '../supabaseClient'

export function useRealtimeSync(userId: string | undefined, onSync: () => void) {
  const onSyncRef = useRef(onSync)
  onSyncRef.current = onSync

  useEffect(() => {
    if (!userId) return

    let timeoutId: ReturnType<typeof setTimeout> | null = null
    const triggerDebouncedSync = () => {
      if (timeoutId) clearTimeout(timeoutId)
      timeoutId = setTimeout(() => {
        onSyncRef.current()
      }, 250)
    }

    const channel = supabase
      .channel(`bananometro-live-${userId}`)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'tasks' }, triggerDebouncedSync)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'subtasks' }, triggerDebouncedSync)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'events' }, triggerDebouncedSync)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'personal_loads' }, triggerDebouncedSync)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'daily_checkins' }, triggerDebouncedSync)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'staffs' }, triggerDebouncedSync)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'staff_members' }, triggerDebouncedSync)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'profiles' }, triggerDebouncedSync)
      .subscribe()

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') triggerDebouncedSync()
    }
    const handleFocus = () => triggerDebouncedSync()

    document.addEventListener('visibilitychange', handleVisibility)
    window.addEventListener('focus', handleFocus)

    return () => {
      if (timeoutId) clearTimeout(timeoutId)
      document.removeEventListener('visibilitychange', handleVisibility)
      window.removeEventListener('focus', handleFocus)
      supabase.removeChannel(channel)
    }
  }, [userId])
}
