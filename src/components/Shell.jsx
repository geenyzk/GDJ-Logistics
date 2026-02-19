import { ArrowRight } from 'lucide-react'
import { NavLink, Outlet } from 'react-router-dom'

const navItems = [
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/press', label: 'Press' },
]

export function Shell() {
  return (
    <div className="min-h-screen bg-slate-100 text-slateink font-body">
      <div className="absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_at_top_left,_#d9f5e3_10%,_#f6f8fb_50%,_#eef2f7_100%)]" />
      <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-6 sm:px-8 lg:px-10">
        <header className="animate-rise rounded-2xl border border-white/70 bg-white/75 px-5 py-4 backdrop-blur md:px-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <NavLink className="font-display text-xl font-semibold tracking-tight" to="/">
              GDJ Logistics
            </NavLink>

            <nav className="flex items-center gap-3 text-sm font-semibold text-slate-600 sm:gap-6 md:gap-8">
              {navItems.map((item) => (
                <NavLink
                  className={({ isActive }) =>
                    `transition hover:text-slate-900 ${isActive ? 'text-slate-900' : 'text-slate-600'}`
                  }
                  key={item.to}
                  to={item.to}
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <NavLink
              className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-700"
              to="/contact"
            >
              Contact Us
              <ArrowRight className="h-4 w-4" />
            </NavLink>
          </div>
        </header>

        <main className="pb-12 pt-12">
          <Outlet />
        </main>

        <footer className="border-t border-slate-200 pt-8 text-sm text-slate-500">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p>© {new Date().getFullYear()} GDJ Logistics. Engineered logistics for industrial growth.</p>
            <p>Global operations hub: Houston, Rotterdam, Singapore</p>
          </div>
        </footer>
      </div>
    </div>
  )
}
