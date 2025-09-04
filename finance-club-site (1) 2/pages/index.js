export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-neutral-50 via-white to-neutral-50 text-neutral-900">
      {/* Navbar */}
      <header className="sticky top-0 z-30 bg-white/70 backdrop-blur border-b border-neutral-200">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center h-10 w-10 rounded-xl bg-neutral-900 text-white font-black">FL</span>
            <span className="font-extrabold">Financial Literacy Club</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#mission" className="hover:text-neutral-600">Mission</a>
            <a href="#modules" className="hover:text-neutral-600">Modules</a>
            <a href="#outreach" className="hover:text-neutral-600">Outreach</a>
            <a href="#events" className="hover:text-neutral-600">Events</a>
            <a href="#join" className="hover:text-neutral-600">Join</a>
          </nav>
          <a href="#join" className="ml-4 inline-flex items-center rounded-xl px-4 py-2 text-sm font-semibold bg-neutral-900 text-white hover:bg-neutral-800">Get Involved</a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative">
        <div className="absolute inset-x-0 -top-24 -z-10 blur-3xl opacity-30">
          <div className="mx-auto h-48 max-w-3xl bg-gradient-to-r from-neutral-900 via-neutral-600 to-neutral-900 rounded-full"></div>
        </div>
        <div className="mx-auto max-w-6xl px-6 pt-16 pb-10 md:pt-24 md:pb-16 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-tight">
              Money skills for real life.
            </h1>
            <p className="mt-4 text-lg md:text-xl text-neutral-700">
              Founded by <span className="font-extrabold">Govind Kanchi</span>, we make budgeting, banking, investing, and credit simple—and share those lessons with our community.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#modules" className="rounded-xl px-5 py-3 text-sm font-semibold bg-neutral-900 text-white hover:bg-neutral-800">Explore Modules</a>
              <a href="#join" className="rounded-xl px-5 py-3 text-sm font-semibold border border-neutral-300 hover:border-neutral-400">Become a Member</a>
            </div>
            <div className="mt-6 flex items-center gap-4 text-sm text-neutral-600">
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-green-500"></span> Weekly workshops
              </span>
              <span>•</span>
              <span>Community teaching program</span>
            </div>
          </div>
          <div className="flex justify-center">
            <img src="/ASB.jpeg" alt="Govind Kanchi — Founder" className="rounded-3xl border border-neutral-200 shadow-lg max-w-md aspect-[4/3] object-cover" />
          </div>
        </div>
      </section>

      {/* Mission */}
      <section id="mission" className="mx-auto max-w-6xl px-6 py-12 md:py-16">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: 'Budgeting', desc: 'Build a spending plan, master needs vs. wants, and set goals you’ll actually hit.' },
            { title: 'Banking', desc: 'Open and manage accounts, avoid fees, and automate smart habits.' },
            { title: 'Investing', desc: 'Learn index funds, risk & return, and the power of compounding.' },
            { title: 'Credit', desc: 'Use credit responsibly, boost your score, and understand loans.' },
            { title: 'Taxes', desc: 'Understand W-4, paystubs, and how to file when it’s time.' },
            { title: 'Careers & Pay', desc: 'Read offer letters, benefits, and negotiate your first salary.' },
          ].map((f) => (
            <div key={f.title} className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-lg font-bold">{f.title}</h3>
              <p className="mt-2 text-neutral-700">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Curriculum Modules */}
      <section id="modules" className="mx-auto max-w-6xl px-6 py-12 md:py-16">
        <h2 className="text-2xl md:text-3xl font-black">Workshop Series</h2>
        <p className="mt-2 text-neutral-700">A 6‑week program with hands‑on activities and real‑world case studies.</p>
        <div className="mt-6 grid md:grid-cols-3 gap-6">
          {[
            ['Week 1', 'Budgeting Bootcamp', 'Track, plan, and build your first zero-based budget.'],
            ['Week 2', 'Banking Basics', 'Checking, savings, and setting up automatic transfers.'],
            ['Week 3', 'Credit & Loans', 'How credit scores work and smart borrowing.'],
            ['Week 4', 'Investing 101', 'Index funds, ETFs, and long-term portfolios.'],
            ['Week 5', 'Taxes & Paystubs', 'Read paystubs, W-4, and tax basics.'],
            ['Week 6', 'Capstone: Teach It', 'Peer-teach lessons to community partners.'],
          ].map(([week, title, desc]) => (
            <div key={title} className="rounded-2xl border border-neutral-200 p-6 bg-white">
              <div className="text-xs font-bold tracking-widest text-neutral-500">{week}</div>
              <h3 className="mt-1 font-bold">{title}</h3>
              <p className="mt-2 text-neutral-700">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Outreach */}
      <section id="outreach" className="mx-auto max-w-6xl px-6 py-12 md:py-16">
        <div className="rounded-3xl border border-neutral-200 p-8 bg-white flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1">
            <h2 className="text-2xl md:text-3xl font-black">Community Outreach</h2>
            <p className="mt-2 text-neutral-700">
              We partner with local adult education centers to deliver lessons on budgeting, banking, and credit. Members co‑teach with mentors and build real presentation skills.
            </p>
            <ul className="mt-4 text-neutral-700 list-disc pl-5 space-y-1">
              <li>Volunteer credit for outreach hours</li>
              <li>Slide decks and lesson plans provided</li>
              <li>Transportation coordinated by officers</li>
            </ul>
          </div>
          <div className="flex-1">
            <div className="rounded-2xl border border-neutral-200 p-6 bg-neutral-50">
              <h3 className="font-bold">Next Outreach Dates</h3>
              <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-xl border p-3 bg-white">
                  <div className="font-semibold">Sep 18</div>
                  <div className="text-neutral-600">Intro to Budgeting</div>
                </div>
                <div className="rounded-xl border p-3 bg-white">
                  <div className="font-semibold">Oct 02</div>
                  <div className="text-neutral-600">Banking Basics</div>
                </div>
                <div className="rounded-xl border p-3 bg-white">
                  <div className="font-semibold">Oct 16</div>
                  <div className="text-neutral-600">Credit 101</div>
                </div>
                <div className="rounded-xl border p-3 bg-white">
                  <div className="font-semibold">Nov 06</div>
                  <div className="text-neutral-600">Investing 101</div>
                </div>
              </div>
              <a href="#join" className="mt-4 inline-flex rounded-xl px-4 py-2 bg-neutral-900 text-white text-sm font-semibold hover:bg-neutral-800">Sign up to teach</a>
            </div>
          </div>
        </div>
      </section>

      {/* Events */}
      <section id="events" className="mx-auto max-w-6xl px-6 py-12 md:py-16">
        <h2 className="text-2xl md:text-3xl font-black">Upcoming Events</h2>
        <div className="mt-6 grid md:grid-cols-3 gap-6">
          {[
            ['Club Kickoff', 'Sep 10, 3:30 PM', 'Room 204 • Snacks provided'],
            ['Investing Sim Launch', 'Sep 24, 3:30 PM', 'Room 204 • Prizes for Top 3'],
            ['Guest Speaker: Local CFP', 'Oct 08, 3:30 PM', 'Library Lecture Hall'],
          ].map(([title, time, loc]) => (
            <div key={title} className="rounded-2xl border border-neutral-200 bg-white p-6">
              <h3 className="font-bold">{title}</h3>
              <p className="mt-2 text-neutral-700">{time}</p>
              <p className="text-neutral-700">{loc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Join */}
      <section id="join" className="mx-auto max-w-6xl px-6 py-12 md:py-16">
        <div className="rounded-3xl border border-neutral-200 p-8 bg-white">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-black">Join the Club</h2>
              <p className="mt-2 text-neutral-700">
                Weekly meetings, leadership opportunities, and real community impact. No prior finance experience needed.
              </p>
              <ul className="mt-4 space-y-2 text-neutral-700">
                <li>• Leadership roles: Outreach, Curriculum, Events</li>
                <li>• Compete in investing simulations & case comps</li>
                <li>• Build a portfolio-worthy project</li>
              </ul>
            </div>
            <form className="space-y-3">
              <input placeholder="Full Name" className="w-full rounded-xl border border-neutral-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-neutral-900" />
              <input placeholder="Email" type="email" className="w-full rounded-xl border border-neutral-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-neutral-900" />
              <textarea placeholder="Why do you want to join?" rows={4} className="w-full rounded-xl border border-neutral-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-neutral-900"></textarea>
              <button className="w-full rounded-xl px-5 py-3 text-sm font-semibold bg-neutral-900 text-white hover:bg-neutral-800">Submit Interest</button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-200">
        <div className="mx-auto max-w-6xl px-6 py-8 text-sm text-neutral-600 flex flex-col md:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Financial Literacy Club • Founded by <span className="font-semibold">Govind Kanchi</span></p>
          <div className="flex items-center gap-4">
            <a href="#mission" className="hover:text-neutral-900">Mission</a>
            <a href="#outreach" className="hover:text-neutral-900">Outreach</a>
            <a href="#events" className="hover:text-neutral-900">Events</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
