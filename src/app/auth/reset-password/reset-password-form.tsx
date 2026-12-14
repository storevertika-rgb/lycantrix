'use client'

import { useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { KeyRound, ShieldCheck } from 'lucide-react'

export default function ResetPasswordForm() {
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [completed, setCompleted] = useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setMessage('')

    if (password.length < 8) {
      setError('La contraseña debe tener al menos 8 caracteres.')
      return
    }

    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden.')
      return
    }

    setLoading(true)

    const supabase = createClient()
    const { error: updateError } = await supabase.auth.updateUser({ password })

    setLoading(false)

    if (updateError) {
      setError('El enlace no es válido o ha caducado. Solicita uno nuevo desde la página de recuperación.')
      return
    }

    setCompleted(true)
    setMessage('Tu contraseña se actualizó correctamente.')
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#080b12] px-5 py-10 text-white">
      <section className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-400/30 bg-blue-500/10">
            <ShieldCheck size={32} className="text-blue-400" />
          </div>
          <h1 className="text-3xl font-black tracking-[0.18em]">LYCANTRIX</h1>
          <p className="mt-2 text-sm text-gray-400">Nueva contraseña</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#111722] p-7 shadow-2xl sm:p-9">
          <h2 className="text-2xl font-bold">Crea tu contraseña</h2>
          <p className="mt-2 text-sm text-gray-400">
            Elige una contraseña nueva de al menos 8 caracteres.
          </p>

          {error && <div role="alert" className="mt-5 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">{error}</div>}
          {message && <div role="status" className="mt-5 rounded-lg border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm text-green-300">{message}</div>}

          {!completed ? (
            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div>
                <label htmlFor="password" className="mb-2 block text-sm font-medium text-gray-300">Nueva contraseña</label>
                <div className="relative">
                  <KeyRound size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                  <input id="password" type="password" required minLength={8} autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Mínimo 8 caracteres" className="h-12 w-full rounded-lg border border-white/10 bg-[#080d16] pl-11 pr-4 text-sm outline-none placeholder:text-gray-600 focus:border-blue-500" />
                </div>
              </div>

              <div>
                <label htmlFor="confirmPassword" className="mb-2 block text-sm font-medium text-gray-300">Confirma tu contraseña</label>
                <input id="confirmPassword" type="password" required minLength={8} autoComplete="new-password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} placeholder="Escríbela nuevamente" className="h-12 w-full rounded-lg border border-white/10 bg-[#080d16] px-4 text-sm outline-none placeholder:text-gray-600 focus:border-blue-500" />
              </div>

              <button type="submit" disabled={loading} className="h-12 w-full rounded-lg bg-blue-600 font-bold transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60">
                {loading ? 'Actualizando...' : 'Guardar nueva contraseña'}
              </button>
            </form>
          ) : (
            <Link href="/admin/login" className="mt-7 flex h-12 w-full items-center justify-center rounded-lg bg-blue-600 font-bold hover:bg-blue-500">
              Ir al inicio de sesión
            </Link>
          )}
        </div>
      </section>
    </main>
  )
}