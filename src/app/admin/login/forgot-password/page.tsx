export const instant = false

import Link from 'next/link'
import { requestPasswordReset } from './actions'
import { ArrowLeft, Mail, ShieldCheck } from 'lucide-react'

type Props = {
  searchParams: Promise<{ error?: string }>
}

export default async function ForgotPasswordPage({ searchParams }: Props) {
  const params = await searchParams

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#080b12] px-5 py-10 text-white">
      <section className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-400/30 bg-blue-500/10">
            <ShieldCheck size={32} className="text-blue-400" />
          </div>
          <h1 className="text-3xl font-black tracking-[0.18em]">LYCANTRIX</h1>
          <p className="mt-2 text-sm text-gray-400">Recuperación de acceso</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#111722] p-7 shadow-2xl sm:p-9">
          <h2 className="text-2xl font-bold">¿Olvidaste tu contraseña?</h2>
          <p className="mt-3 text-sm leading-6 text-gray-400">
            Escribe el correo de tu cuenta de administrador. Te enviaremos un enlace para crear una contraseña nueva.
          </p>

          {params.error && (
            <div role="alert" className="mt-5 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              {params.error === 'missing'
                ? 'Escribe tu correo electrónico.'
                : 'No pudimos enviar el correo. Comprueba la configuración de correo de Supabase e inténtalo más tarde.'}
            </div>
          )}

          <form action={requestPasswordReset} className="mt-7 space-y-5">
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-300">Correo electrónico</label>
              <div className="relative">
                <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                <input id="email" name="email" type="email" required autoComplete="email" placeholder="correo@ejemplo.com" className="h-12 w-full rounded-lg border border-white/10 bg-[#080d16] pl-11 pr-4 text-sm outline-none placeholder:text-gray-600 focus:border-blue-500" />
              </div>
            </div>

            <button type="submit" className="h-12 w-full rounded-lg bg-blue-600 font-bold transition hover:bg-blue-500">
              Enviar enlace de recuperación
            </button>
          </form>

          <Link href="/admin/login" className="mt-7 flex items-center justify-center gap-2 text-sm text-gray-400 transition hover:text-white">
            <ArrowLeft size={16} /> Volver al inicio de sesión
          </Link>
        </div>
      </section>
    </main>
  )
}