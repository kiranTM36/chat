import { Link } from 'react-router-dom'

const Home = () => (
  //bg-[#f8fafc]
  <main className="flex h-full items-center justify-center bg-[#f8fafc]  px-6 py-12">
    <section className="max-w-lg text-center">
      <div className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-600 text-2xl text-white shadow-lg shadow-violet-200">✦</div>
      <p className="mb-3 text-sm font-semibold uppercase tracking-[.18em] text-violet-600">A little more connected</p>
      <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">Good conversations start here.</h1>
      <p className="mx-auto mt-4 max-w-md text-base leading-7 text-slate-500">Pick someone from your conversations to say hello. Your next great chat is just around the corner.</p>
      <Link to="/chat" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-violet-200 transition hover:bg-violet-700">Start a conversation <span aria-hidden="true">→</span></Link>
    </section>
  </main>
)

export default Home
