import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { NavLink } from 'react-router-dom'
import { getAllUser } from '../store/userSlice'
import { type AppDispatch, type RootState } from '../store/store'

const palette = [
  'bg-rose-100 text-rose-600', 'bg-sky-100 text-sky-700',
  'bg-amber-100 text-amber-700', 'bg-emerald-100 text-emerald-700',
  'bg-indigo-100 text-indigo-700', 'bg-pink-100 text-pink-700',
]

const Sidenav = () => {
  const dispatch = useDispatch<AppDispatch>()
  const { users , user } = useSelector((state: RootState) => state.user)
  console.log(users);
  

  useEffect(() => { dispatch(getAllUser(Number(user.id))) }, [dispatch])

  return (
    <aside className="flex min-h-0 flex-col border-b border-slate-200 bg-white px-4 pb-3 pt-3 md:border-b-0 md:border-r sm:px-5">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-slate-900">Messages</h2>
          <p className="mt-0.5 text-xs text-slate-500">Pick up where you left off</p>
        </div>
        <span className="rounded-full bg-violet-50 px-2.5 py-1 text-xs font-medium text-violet-700">{users.length}</span>
      </div>
      <label className="mb-4 flex h-10 items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3 text-slate-400 focus-within:border-violet-300">
        <svg aria-hidden="true" className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>
        <input aria-label="Search conversations" placeholder="Search conversations" className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400" onChange={(event) => { document.querySelectorAll<HTMLElement>('[data-contact]').forEach((contact) => { contact.hidden = !contact.dataset.contact?.includes(event.target.value.toLowerCase()) }) }} />
      </label>
      <p className="mb-2.5 px-1 text-[11px] font-semibold uppercase tracking-[.14em] text-slate-400">All conversations</p>
      <nav aria-label="Conversations" className="flex min-h-0 flex-col gap-1 overflow-y-auto">
        {users.map((user, index) => (
          <NavLink key={user.id} to={`/chat/${user.id}`} data-contact={user.name.toLowerCase()} className={({ isActive }) => `group flex min-w-0 items-center gap-3 rounded-xl px-3 py-3 transition ${isActive ? 'bg-violet-50 ring-1 ring-violet-100' : 'hover:bg-slate-50'}`}>
            <span className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${palette[index % palette.length]}`}>
              {user.name.slice(0, 1).toUpperCase()}
              <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-emerald-400" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium text-slate-800">{user.name}</span>
              <span className="mt-0.5 block truncate text-xs text-slate-400">Tap to start chatting</span>
            </span>
          </NavLink>
        ))}
        {users.length === 0 && <p className="px-2 py-5 text-center text-sm leading-6 text-slate-500">No conversations yet. Check back when your friends join.</p>}
      </nav>
    </aside>
  )
}

export default Sidenav
