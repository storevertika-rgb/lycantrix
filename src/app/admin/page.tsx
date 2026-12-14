export const instant = false

import Link from 'next/link'
import {
  LayoutDashboard,
  ShoppingCart,
  ShoppingBag,
  Package,
  Tags,
  ChartNoAxesCombined,
  Wallet,
  Users,
  Truck,
  Settings,
  Store,
  ShieldCheck,
  LogOut,
  ArrowUpRight,
  Boxes,
  Image,
  Search,
} from 'lucide-react'

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { logout } from './login/actions'

const navigation = [
  {
    title: 'GENERAL',
    items: [
      { name: 'Panel principal', icon: LayoutDashboard, active: true },
    ],
  },
  {
    title: 'COMERCIO',
    items: [
      { name: 'Ventas', icon: ShoppingCart },
      { name: 'Pedidos', icon: ShoppingBag },
      { name: 'Productos', icon: Package },
      { name: 'Categorías', icon: Tags, href: '/admin/categories' },
      { name: 'Inventario', icon: Boxes },
    ],
  },
  {
    title: 'NEGOCIO',
    items: [
      { name: 'Estadísticas', icon: ChartNoAxesCombined },
      { name: 'Finanzas', icon: Wallet },
      { name: 'Clientes', icon: Users },
      { name: 'Proveedores', icon: Truck },
    ],
  },
  {
    title: 'PERSONALIZACIÓN',
    items: [
      { name: 'Diseño de tienda', icon: Image },
      { name: 'Configuración', icon: Settings },
    ],
  },
]

const modules = [
  {
    name: 'Ventas',
    description: 'Registra y administra las ventas presenciales y online.',
    icon: ShoppingCart,
  },
  {
    name: 'Pedidos',
    description: 'Consulta pedidos, pagos, entregas y estados.',
    icon: ShoppingBag,
  },
  {
    name: 'Productos',
    description: 'Administra referencias, precios, fotografías y variantes.',
    icon: Package,
  },
  {
    name: 'Inventario',
    description: 'Controla existencias, agotados y reposiciones.',
    icon: Boxes,
  },
  {
    name: 'Estadísticas',
    description: 'Analiza ventas, productos destacados y tendencias.',
    icon: ChartNoAxesCombined,
  },
  {
    name: 'Finanzas',
    description: 'Controla ingresos, costos, gastos y utilidades.',
    icon: Wallet,
  },
]

export default async function AdminPage() {
  const supabase = await createClient()

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser()

  if (userError || !user) {
    redirect('/admin/login')
  }

  const { data: isAdmin, error: adminError } =
    await supabase.rpc('is_admin')

  if (adminError || isAdmin !== true) {
    redirect('/admin/login?error=unauthorized')
  }

  const { count: categoryCount, error: categoryError } =
    await supabase
      .from('categories')
      .select('*', { count: 'exact', head: true })

  const totalCategories = categoryError ? null : categoryCount ?? 0

  return (
    <main className="min-h-screen bg-[#080b12] text-white">
      <div className="flex min-h-screen">

        <aside className="hidden w-64 shrink-0 border-r border-white/10 bg-[#0c111b] lg:flex lg:flex-col">
          <div className="border-b border-white/10 px-6 py-6">
            <Link href="/" className="block">
              <h1 className="text-2xl font-black tracking-[0.18em]">
                LYCANTRIX
              </h1>
              <p className="mt-1 text-[10px] tracking-[0.25em] text-blue-400">
                TU TIENDA, SIN FRONTERAS
              </p>
            </Link>
          </div>

          <nav className="flex-1 space-y-7 overflow-y-auto px-4 py-7">
            {navigation.map((group) => (
              <div key={group.title}>
                <p className="mb-3 px-3 text-[10px] font-bold tracking-[0.2em] text-gray-500">
                  {group.title}
                </p>

                <div className="space-y-1">
                  {group.items.map((item) => {
                    const Icon = item.icon
                    const active = 'active' in item && item.active
                    const className = `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${
                      active
                        ? 'border border-blue-500/20 bg-blue-500/10 font-semibold text-blue-400'
                        : 'text-gray-400'
                    } ${'href' in item ? 'hover:bg-blue-500/10 hover:text-blue-400' : ''}`

                    const content = (
                      <>
                        <Icon size={17} />
                        <span>{item.name}</span>
                        {!active && !('href' in item) && (
                          <span className="ml-auto text-[9px] text-gray-600">
                            PRONTO
                          </span>
                        )}
                      </>
                    )

                    return 'href' in item ? (
                      <Link
                        key={item.name}
                        href={item.href ?? '/admin/categories'}
                        className={className}
                        title="Administrar categorías"
                      >
                        {content}
                      </Link>
                    ) : (
                      <div
                        key={item.name}
                        className={className}
                        title={active ? 'Página actual' : 'Módulo en desarrollo'}
                      >
                        {content}
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </nav>

          <div className="border-t border-white/10 p-4">
            <Link
              href="/"
              className="mb-3 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-gray-400 transition hover:bg-white/5 hover:text-white"
            >
              <Store size={17} />
              Ver tienda pública
              <ArrowUpRight size={14} className="ml-auto" />
            </Link>

            <form action={logout}>
              <button
                type="submit"
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-gray-400 transition hover:bg-red-500/10 hover:text-red-400"
              >
                <LogOut size={17} />
                Cerrar sesión
              </button>
            </form>
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#080b12]/95 px-5 py-4 backdrop-blur-xl sm:px-8">
            <div>
              <p className="text-xs text-gray-500">LYCANTRIX / ADMINISTRACIÓN</p>
              <h2 className="mt-1 text-lg font-bold">Centro de control</h2>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 md:flex">
                <Search size={15} className="text-gray-500" />
                <span className="text-xs text-gray-500">Administración</span>
              </div>

              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400">
                <ShieldCheck size={18} />
              </div>
            </div>
          </header>

          <div className="mx-auto max-w-[1500px] space-y-9 p-5 sm:p-8">
            <section className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-400">
                  <span className="h-2 w-2 rounded-full bg-green-400" />
                  Sistema de administración
                </div>

                <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
                  Bienvenido a LYCANTRIX.
                </h1>

                <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-400">
                  Administra tu tienda, organiza tus productos y controla
                  las operaciones de tu negocio desde un solo lugar.
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#111722] px-4 py-3">
                <p className="text-[10px] font-bold tracking-widest text-gray-500">
                  CUENTA ADMINISTRADORA
                </p>
                <p className="mt-1 max-w-64 truncate text-sm font-medium text-gray-200">
                  {user.email}
                </p>
                <p className="mt-1 text-xs text-green-400">Acceso verificado</p>
              </div>
            </section>

            <section>
              <div className="mb-4">
                <h2 className="text-sm font-bold">Resumen de la plataforma</h2>
                <p className="mt-1 text-xs text-gray-500">
                  Información disponible actualmente en la base de datos.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-xl border border-white/10 bg-[#111722] p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-400">Categorías</span>
                    <Tags size={19} className="text-blue-400" />
                  </div>
                  <p className="mt-4 text-3xl font-black">
                    {totalCategories === null ? '—' : totalCategories}
                  </p>
                  <p className="mt-2 text-xs text-gray-500">
                    Registros en Supabase
                  </p>
                  <Link href="/admin/categories" className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-blue-400 hover:text-blue-300">
                    Administrar categorías <ArrowUpRight size={13} />
                  </Link>
                </div>

                {[
                  { name: 'Productos', icon: Package },
                  { name: 'Ventas', icon: ShoppingCart },
                  { name: 'Pedidos', icon: ShoppingBag },
                ].map((item) => {
                  const Icon = item.icon

                  return (
                    <div
                      key={item.name}
                      className="rounded-xl border border-white/10 bg-[#111722] p-5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-400">{item.name}</span>
                        <Icon size={19} className="text-blue-400" />
                      </div>
                      <p className="mt-4 text-3xl font-black text-gray-600">—</p>
                      <p className="mt-2 text-xs text-gray-500">
                        Módulo pendiente de conexión
                      </p>
                    </div>
                  )
                })}
              </div>
            </section>

            <section>
              <div className="mb-5">
                <h2 className="text-xl font-bold">Administración del negocio</h2>
                <p className="mt-1 text-sm text-gray-500">
                  Aquí centralizaremos las herramientas de gestión de LYCANTRIX.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {modules.map((module) => {
                  const Icon = module.icon

                  return (
                    <article
                      key={module.name}
                      className="group rounded-xl border border-white/10 bg-[#111722] p-5"
                    >
                      <div className="mb-5 flex items-center justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-400">
                          <Icon size={21} />
                        </div>
                        <span className="rounded-full border border-white/10 px-2.5 py-1 text-[9px] font-bold tracking-wider text-gray-500">
                          EN DESARROLLO
                        </span>
                      </div>

                      <h3 className="text-base font-bold">{module.name}</h3>
                      <p className="mt-2 min-h-10 text-xs leading-5 text-gray-400">
                        {module.description}
                      </p>
                    </article>
                  )
                })}
              </div>
            </section>

            <section className="rounded-xl border border-blue-500/20 bg-blue-500/[0.05] p-5 sm:p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
                  <ShieldCheck size={21} />
                </div>

                <div>
                  <h3 className="font-bold">Seguridad de la administración</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-400">
                    Tu sesión ha sido verificada y los permisos de administrador
                    han sido comprobados desde Supabase. Los módulos se conectarán
                    progresivamente a la base de datos.
                  </p>
                </div>
              </div>
            </section>

            <footer className="flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-gray-600 sm:flex-row">
              <p>© 2026 LYCANTRIX · Tu tienda, sin fronteras.</p>
              <p>Centro de administración</p>
            </footer>
          </div>
        </div>
      </div>
    </main>
  )
}
