import { Outlet } from 'react-router-dom'
import Navbar from './components/Navbar'
import Sidenav from './components/Sidenav'

const Layout = () => (
  <div className="flex h-dvh min-h-0 flex-col overflow-hidden bg-slate-50 text-slate-900">
    <Navbar />
    <div className="grid min-h-0 flex-1 grid-cols-1 md:grid-cols-[280px_minmax(0,1fr)]">
      <Sidenav />
      <main className="min-h-0 min-w-0 overflow-hidden">
        <Outlet />
      </main>
    </div>
  </div>
)

export default Layout
