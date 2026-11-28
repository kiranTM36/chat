import { MessageCircle } from 'lucide-react'

const Home = () => (
  <section className="flex h-full min-h-0 items-center justify-center overflow-y-auto px-5 py-10">
    <div className="max-w-md text-center">
      <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-700">
        <MessageCircle size={26} />
      </div>
      <p className="text-xs font-semibold uppercase tracking-[.16em] text-violet-600">A little more connected</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">Good conversations start here.</h1>
      <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-slate-500">Choose a person from your conversations to start chatting.</p>
    </div>
  </section>
)

export default Home
