export const instant = false

import Link from 'next/link'
import { login } from './actions'
import { ShieldCheck, Store } from 'lucide-react'

type LoginPageProps = {
  searchParams: Promise<{
    error?: string
    reset?: string
  }>
}

export default async function AdminLoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams

  const errorMessages: Record<string, string> = {
    missing: 'Completa tu correo y contraseÃ±a.',
    invalid: 'El correo o la contraseÃ±a son incorrectos.',
    unauthorized: 'Esta cuenta no tiene permisos de administrador.',
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#080b12] px-5 py-10 text-white">
      <section className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-400/30 bg-blue-500/10">
            <ShieldCheck size={32} className="text-blue-400" />
          </div>
          <h1 className="text-3xl font-black tracking-[0.18em]">LYCANTRIX</h1>
          <p className="mt-2 text-sm text-gray-400">Panel de administraciÃ³n</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#111722] p-7 shadow-2xl sm:p-9">
          <div className="mb-7">
            <div className="mb-3 flex items-center gap-2 text-blue-400">
              <Store size={19} />
              <span className="text-xs font-bold uppercase tracking-widest">Acceso privado</span>
            </div>
            <h2 className="text-2xl font-bold">Bienvenido</h2>
            <p className="mt-2 text-sm text-gray-400">
              Ingresa con tu cuenta autorizada para administrar la tienda.
            </p>
          </div>

          {params.error && (
            <div role="alert" className="mb-5 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              {errorMessages[params.error] ?? 'No se pudo completar la solicitud.'}
            </div>
          )}

          {params.reset === 'sent' && (
            <div className="mb-5 rounded-lg border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm text-green-300">
              Si el correo estÃ¡ registrado, recibirÃ¡s un enlace para recuperar tu contraseÃ±a. Revisa tambiÃ©n el correo no deseado.
            </div>
          )}

          <form action={login} className="space-y-5">
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-300">Correo electrÃ³nico</label>
              <input id="email" name="email" type="email" autoComplete="username" required placeholder="correo@ejemplo.com" className="h-12 w-full rounded-lg border border-white/10 bg-[#080d16] px-4 text-sm outline-none placeholder:text-gray-600 focus:border-blue-500" />
            </div>

            <div>
              <label htmlFor="password" className="mb-2 block text-sm font-medium text-gray-300">ContraseÃ±a</label>
              <input id="password" name="password" type="password" autoComplete="current-password" required placeholder="Tu contraseÃ±a" className="h-12 w-full rounded-lg border border-white/10 bg-[#080d16] px-4 text-sm outline-none placeholder:text-gray-600 focus:border-blue-500" />
            </div>

            <div className="text-right">
              <Link href="/admin/login/forgot-password" className="text-sm font-medium text-blue-400 hover:text-blue-300">
                Â¿Olvidaste tu contraseÃ±a?
              </Link>
            </div>

            <button type="submit" className="flex h-12 w-full items-center justify-center rounded-lg bg-blue-600 font-bold transition hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-400">
              Iniciar sesiÃ³n
            </button>
          </form>

          <p className="mt-7 text-center text-xs leading-5 text-gray-500">
            Acceso exclusivo para personal autorizado de LYCANTRIX.
          </p>
        </div>

        <p className="mt-6 text-center text-xs text-gray-600">LYCANTRIX Â© 2026</p>
      </section>
    </main>
  )
}