import React, { useState, useEffect } from 'react'
import { Loader2, Eye, EyeOff, Share2, Copy, Check } from 'lucide-react'
import { supabase } from '../supabaseClient'
import { storage } from '../services/platform'
import { BananaMascot } from './BananaMascot'

export function AuthScreen() {
  const pendingJoin = storage.get('bananometro_pending_join')

  const [selectedMode, setSelectedMode] = useState(
    () => storage.get('bananometro_selected_mode') || 'normal'
  )
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot'>(() =>
    pendingJoin ? 'signup' : 'login'
  )
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [displayName, setDisplayName] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null)
  const [isStandalone, setIsStandalone] = useState(false)
  const [copiedUrl, setCopiedUrl] = useState(false)

  const isScout = selectedMode === 'scout'

  const ua = typeof navigator !== 'undefined' ? navigator.userAgent : ''
  const isInAppBrowser = /FBAN|FBAV|Instagram|WhatsApp|GSA|Line|Snapchat/i.test(ua)
  const isIos = /iPad|iPhone|iPod/.test(ua)
  const isIosChrome = isIos && /CriOS/i.test(ua)

  useEffect(() => {
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as any).standalone === true
    setIsStandalone(standalone)

    const params = new URLSearchParams(window.location.search)
    const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ''))
    const urlError = params.get('error_description') || hashParams.get('error_description')
    if (urlError) {
      setMode('login')
      setMessage('Account già confermato o link già usato! Accedi qui sotto con email e password 🍌')
      window.history.replaceState({}, '', window.location.pathname)
    }

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault()
      setDeferredPrompt(e)
    }
    window.addEventListener('beforeinstallprompt', handleBeforeInstall)
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstall)
  }, [])

  const handleDirectInstall = async () => {
    if (!deferredPrompt) return
    deferredPrompt.prompt()
    await deferredPrompt.userChoice
    setDeferredPrompt(null)
  }

  const handleCopySiteUrl = async () => {
    await navigator.clipboard.writeText(window.location.origin)
    setCopiedUrl(true)
    setTimeout(() => setCopiedUrl(false), 2500)
  }

  const handleSelectAppMode = (newMode: string) => {
    setSelectedMode(newMode)
    storage.set('bananometro_selected_mode', newMode)
  }

  const handleSubmit = async (e: React.FormEvent) => {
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
      } else if (mode === 'signup') {
        storage.set('bananometro_selected_mode', selectedMode)
        const currentInvite = storage.get('bananometro_pending_join')
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: window.location.origin,
            data: {
              full_name: displayName.trim() || email.split('@')[0],
              app_mode: selectedMode,
              ...(currentInvite ? { pending_join: currentInvite } : {}),
            },
          },
        })
        if (error) {
          if (/already registered|already exists/i.test(error.message)) {
            setMode('login')
            setMessage('Questo account esiste già! Inserisci la password qui sotto per accedere 🍌')
            return
          }
          throw error
        }
        if (data?.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
          setMode('login')
          setMessage('Hai già un account con questa email! Accedi direttamente qui sotto 🍌')
          return
        }
        if (!data.session) {
          setMode('login')
          setMessage(
            currentInvite
              ? 'Account creato! Clicca il link nella mail di conferma: entrerai subito nel gruppo invitato 🍌'
              : 'Account creato! Clicca il link nella mail di conferma e poi accedi qui 🍌'
          )
        }
      } else {
        storage.remove('bananometro_selected_mode')
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) {
          if (/Email not confirmed/i.test(error.message)) {
            throw new Error('Devi prima cliccare il link di conferma nella tua email (controlla anche in Spam).')
          }
          if (/Invalid login credentials/i.test(error.message)) {
            throw new Error('Email o password errate. Se hai appena confermato l’email, usa la password scelta.')
          }
          throw error
        }
      }
    } catch (err: any) {
      setError(err.message || 'Errore di connessione.')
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
      <div className="w-full max-w-md space-y-3">
        {isInAppBrowser && (
          <div className="bg-amber-200 border-[3px] border-[#2C1E14] rounded-2xl p-3 shadow-[4px_4px_0_#2C1E14] text-xs font-extrabold text-[#2C1E14] space-y-2">
            <p>
              ⚠️ Hai aperto il link dentro WhatsApp o Mail: premi i <b>3 puntini (⋮)</b> o l’icona bussola in basso e scegli <b>Apri in {isIos ? 'Safari' : 'Chrome'}</b> per non perdere l’accesso!
            </p>
            <button
              type="button"
              onClick={handleCopySiteUrl}
              className="w-full py-1.5 px-3 rounded-xl bg-white border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] font-extrabold text-xs flex items-center justify-center gap-1.5"
            >
              {copiedUrl ? <><Check className="w-3.5 h-3.5" /> Link copiato!</> : <><Copy className="w-3.5 h-3.5" /> Copia link del sito</>}
            </button>
          </div>
        )}

        <div className="bg-white border-[3px] border-[#2C1E14] rounded-3xl p-5 sm:p-6 shadow-[5px_5px_0px_#2C1E14]">
          <div className="flex flex-col items-center text-center mb-4">
            <BananaMascot mood={isScout ? 'zen' : 'smug'} mode={selectedMode} size={82} />
            <h1 className="text-3xl font-bold text-[#2C1E14] mt-1.5" style={{ fontFamily: "'Fredoka', sans-serif" }}>
              Bananometro
            </h1>
            <p className="text-xs font-bold text-[#6E5643] mt-0.5">
              {isScout
                ? 'Co.Ca., Staff & Cambuse: quante banane hai? 🍌'
                : 'Lavoro, Amici & Casa: quante banane ti restano? 🍌'}
            </p>
          </div>

          {pendingJoin && (
            <div className="mb-3.5 p-2.5 rounded-2xl bg-emerald-100 border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] text-xs font-extrabold text-[#2C1E14] text-center">
              🎟️ Invito rilevato (Codice: <span className="font-black tracking-wider">{pendingJoin}</span>)!
              <span className="block text-[11px] font-bold text-[#3B5240] mt-0.5">
                Registrati (o accedi) qui sotto per entrare subito nel gruppo.
              </span>
            </div>
          )}

          <div className="grid grid-cols-2 gap-1.5 bg-[#F6EFE0] p-1 rounded-2xl border-2 border-[#2C1E14] mb-4">
            <button
              type="button"
              onClick={() => { setMode('login'); setError(null); setMessage(null) }}
              className={`py-2 rounded-xl text-xs font-extrabold touch-manipulation transition ${
                mode === 'login' || mode === 'forgot'
                  ? 'bg-[#FFD43B] text-[#2C1E14] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14]'
                  : 'text-[#6E5643]'
              }`}
            >
              Accedi
            </button>
            <button
              type="button"
              onClick={() => { setMode('signup'); setError(null); setMessage(null) }}
              className={`py-2 rounded-xl text-xs font-extrabold touch-manipulation transition ${
                mode === 'signup'
                  ? 'bg-[#FFD43B] text-[#2C1E14] border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14]'
                  : 'text-[#6E5643]'
              }`}
            >
              Registrati
            </button>
          </div>

          {mode === 'signup' && !pendingJoin && (
            <div className="mb-3.5">
              <p className="text-[11px] font-extrabold uppercase text-center text-[#6E5643] mb-1.5">
                Scegli il tuo ambiente iniziale:
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleSelectAppMode('normal')}
                  className={`p-2.5 rounded-2xl border-2 border-[#2C1E14] text-left active:translate-y-0.5 touch-manipulation transition ${
                    !isScout
                      ? 'bg-[#FFD43B] shadow-[0_3px_0_#2C1E14] -translate-y-0.5'
                      : 'bg-[#FFFDF7] shadow-[0_2px_0_#2C1E14] opacity-80'
                  }`}
                >
                  <p className="text-xs font-black text-[#2C1E14]">😎 Persone Normali</p>
                  <p className="text-[10px] font-bold text-[#5C4636] mt-0.5 leading-tight">
                    Lavoro, amici, casa
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectAppMode('scout')}
                  className={`p-2.5 rounded-2xl border-2 border-[#2C1E14] text-left active:translate-y-0.5 touch-manipulation transition ${
                    isScout
                      ? 'bg-[#FFD43B] shadow-[0_3px_0_#2C1E14] -translate-y-0.5'
                      : 'bg-[#FFFDF7] shadow-[0_2px_0_#2C1E14] opacity-80'
                  }`}
                >
                  <p className="text-xs font-black text-[#2C1E14]">⚜️ Modalità Scout</p>
                  <p className="text-[10px] font-bold text-[#5C4636] mt-0.5 leading-tight">
                    Co.Ca., Staff, cambuse
                  </p>
                </button>
              </div>
            </div>
          )}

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
                  placeholder={isScout ? 'Es. Akela, Luca, Lupo...' : 'Es. Luca, Giulia...'}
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
                ? 'Accedi 🍌'
                : mode === 'signup'
                  ? 'Crea Account 🍌'
                  : 'Invia Link Reset Password 🔑'}
            </button>
          </form>
        </div>

        {!isStandalone && !isInAppBrowser && (
          <div className="bg-[#FFF9DB] border-[3px] border-[#2C1E14] rounded-2xl p-3 shadow-[4px_4px_0_#2C1E14] space-y-2 text-xs font-bold text-[#2C1E14]">
            {deferredPrompt ? (
              <button
                type="button"
                onClick={handleDirectInstall}
                className="w-full py-2.5 rounded-xl bg-emerald-300 border-2 border-[#2C1E14] shadow-[0_3px_0_#2C1E14] active:translate-y-0.5 touch-manipulation font-black text-sm"
                style={{ fontFamily: "'Fredoka', sans-serif" }}
              >
                📲 Installa Bananometro sulla Home (1 tap)
              </button>
            ) : isIosChrome ? (
              <div className="space-y-2">
                <p className="leading-snug">
                  🍎 <b>Sei su Chrome per iPhone:</b> tocca <b>Condividi</b> <Share2 className="w-3.5 h-3.5 inline" /> in <b>alto a destra</b> nella barra indirizzo → <b>Aggiungi alla schermata Home</b> (poi accedi una sola volta dall'icona).
                </p>
                <p className="text-[11px] text-[#5C4636] leading-snug">
                  💡 <i>Vuoi anche le notifiche Push a schermo spento?</i> Su iPhone servono Safari: copia il link e incollalo su Safari prima di aggiungerlo alla Home.
                </p>
                <button
                  type="button"
                  onClick={handleCopySiteUrl}
                  className="w-full py-1.5 px-3 rounded-xl bg-white border-2 border-[#2C1E14] shadow-[0_2px_0_#2C1E14] font-extrabold text-xs flex items-center justify-center gap-1.5"
                >
                  {copiedUrl ? <><Check className="w-3.5 h-3.5" /> Link copiato! Incollalo su Safari</> : <><Copy className="w-3.5 h-3.5" /> Copia link per aprire su Safari</>}
                </button>
              </div>
            ) : isIos ? (
              <p className="leading-snug">
                🍎 <b>Icona su iPhone (Safari):</b> tocca <b>Condividi</b> <Share2 className="w-3.5 h-3.5 inline" /> in basso → <b>Aggiungi alla schermata Home</b>, poi accedi una sola volta dall'icona.
              </p>
            ) : (
              <p className="leading-snug">
                🤖 <b>Icona su Android (Chrome):</b> premi il menu <b>⋮</b> in alto a destra → <b>Installa app</b> (poi accedi una sola volta dall'icona).
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export function ResetPasswordScreen({ hasSession, initialError, onSuccess, onCancel }: any) {
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(initialError || null)

  useEffect(() => {
    if (initialError) setError(initialError)
  }, [initialError])

  const handleSubmit = async (e: React.FormEvent) => {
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
            Imposta la tua Password
          </h1>
          <p className="text-xs font-bold text-[#6E5643] mt-1">
            Scegli una password per entrare subito su Bananometro:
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
                Conferma Password
              </label>
              <input
                type={showPassword ? 'text' : 'password'}
                required
                minLength={6}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Ripeti la password"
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