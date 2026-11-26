import { Outlet } from 'react-router-dom'
import Navbar from './components/Navbar'
import Sidenav from './components/Sidenav'

const Layout = () => (
    <div className="bg-[#f8fafc] text-slate-900">
        <div>
            <Navbar />
        </div>
        <div className="grid h-[90vh] mt-[10vh] grid-cols-[20%_80%]">
            <aside className="border-b border-slate-100 bg-white">
                <Sidenav />
            </aside>
            <div className="min-w-0"><Outlet /></div>
        </div>
    </div>
)

export default Layout
