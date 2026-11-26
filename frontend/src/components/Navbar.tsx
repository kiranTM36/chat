import { Link } from 'react-router-dom'

const Navbar = () => (
  <header className="fixed top-0 left-0 w-full h-[10vh] shrink-0 border-b border-slate-100 bg-white z-30">
    <div className="mx-auto flex h-full max-w-360 items-center justify-between px-5 sm:px-8">

      <Link to="/" className="flex items-center gap-3" aria-label="Mingle home">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-lg font-bold text-white">
          m
        </span>

        <span className="text-lg font-semibold tracking-tight text-slate-900">
          mingle<span className="text-violet-600">.</span>
        </span>
      </Link>

      <div className="flex items-center gap-3">
        <span className="hidden text-sm text-slate-500 sm:inline">
          Your space to connect
        </span>

        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-100 text-sm font-semibold text-violet-700">
          Y
        </span>
      </div>

    </div>
  </header>
)

export default Navbar