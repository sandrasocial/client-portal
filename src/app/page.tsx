export default function Home() {
  return (
    <div className="min-h-screen bg-stone-50">
      {/* Navigation Bar */}
      <nav className="border-b border-stone-200 bg-white sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-xs uppercase tracking-widest text-stone-400">Your Brand</p>
              <h1 className="text-xl font-light text-stone-900">AI Marketing System</h1>
            </div>
            <div className="text-right text-sm text-stone-400">
              Complete Setup
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="bg-white border-b border-stone-200">
        <div className="max-w-5xl mx-auto px-6 py-20 text-center">
          <h2 className="text-5xl font-light mb-4 text-stone-900">
            Your content system is ready
          </h2>
          <p className="text-lg text-stone-500 font-light">
            Everything you need to be visible, consistent, and authentic.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-6 py-16">

        {/* Strategy Section */}
        <div className="mb-20">
          <h3 className="text-sm uppercase tracking-widest text-stone-400 mb-8">Your Strategy</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-8 border border-stone-200">
              <h4 className="text-sm font-semibold text-stone-900 mb-3">Content Pillars</h4>
              <ul className="space-y-2 text-sm text-stone-600">
                <li>→ Personal Brand & Visibility</li>
                <li>→ Education & Insights</li>
                <li>→ Social Proof & Results</li>
                <li>→ Inspiration & Connection</li>
              </ul>
            </div>
            <div className="bg-white p-8 border border-stone-200">
              <h4 className="text-sm font-semibold text-stone-900 mb-3">Your Voice</h4>
              <p className="text-sm text-stone-600 leading-relaxed">
                Warm, direct, empowering. No fluff. Real talk that builds trust and moves people to action.
              </p>
              <p className="text-sm text-stone-400 mt-4">Posting: 3x per week</p>
            </div>
          </div>
        </div>

        {/* Instagram Section */}
        <div className="mb-20">
          <h3 className="text-sm uppercase tracking-widest text-stone-400 mb-8">Instagram Feed Grid (9 Posts)</h3>
          <div className="bg-white border border-stone-200 p-8">
            <div className="grid grid-cols-3 gap-4 mb-8">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
                <div key={i} className="aspect-square bg-stone-100 border border-stone-200 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-xs text-stone-400 mb-1">Post {i}</p>
                    <p className="text-2xl">📸</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-stone-200 pt-8">
              <h4 className="text-sm font-semibold text-stone-900 mb-4">Post 1 — Personal Brand</h4>
              <p className="text-sm text-stone-600 mb-3">
                A story that shows who you are. Hook first line. Value in middle. Clear call to action.
              </p>
              <p className="text-xs text-stone-400">Hashtags: #PersonalBrand #Visibility #BuildInPublic</p>
            </div>
          </div>
        </div>

        {/* Email Sequences */}
        <div className="mb-20">
          <h3 className="text-sm uppercase tracking-widest text-stone-400 mb-8">Email Sequences (5 Emails)</h3>
          <div className="space-y-4">
            {[
              { day: "Day 0", subject: "Welcome", desc: "Build trust + introduce yourself" },
              { day: "Day 2", subject: "Value", desc: "Share your best insight" },
              { day: "Day 5", subject: "Social Proof", desc: "Show results your clients got" },
              { day: "Day 7", subject: "Offer", desc: "Limited-time opportunity" },
              { day: "Day 10", subject: "Final Push", desc: "Last chance message" }
            ].map((email, i) => (
              <div key={i} className="bg-white border border-stone-200 p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-stone-400 mb-1">{email.day}</p>
                    <h4 className="text-sm font-semibold text-stone-900">{email.subject}</h4>
                    <p className="text-sm text-stone-600 mt-2">{email.desc}</p>
                  </div>
                  <button className="text-xs uppercase tracking-widest text-stone-400 hover:text-stone-900 border border-stone-200 px-3 py-2">
                    Copy
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Calendar */}
        <div className="mb-20">
          <h3 className="text-sm uppercase tracking-widest text-stone-400 mb-8">30-Day Calendar</h3>
          <div className="bg-white border border-stone-200 p-8">
            <div className="grid grid-cols-7 gap-2 text-center">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                <p key={day} className="text-xs uppercase tracking-widest text-stone-400 py-2">{day}</p>
              ))}
              {[...Array(30)].map((_, i) => (
                <div key={i} className={`aspect-square border ${i % 3 === 0 ? 'border-stone-400 bg-stone-100' : 'border-stone-200'} flex items-center justify-center`}>
                  <p className="text-xs text-stone-500">{i + 1}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-stone-400 mt-4">Days highlighted = Content posting days</p>
          </div>
        </div>

        {/* Implementation */}
        <div className="mb-20">
          <h3 className="text-sm uppercase tracking-widest text-stone-400 mb-8">Next Steps</h3>
          <div className="bg-stone-100 border border-stone-200 p-8">
            <ol className="space-y-3 text-sm text-stone-700">
              <li><strong>1. Download your content</strong> — Copy all captions and email templates</li>
              <li><strong>2. Schedule your posts</strong> — Use Later, Planoly, or native Instagram scheduler</li>
              <li><strong>3. Set up your emails</strong> — Paste sequences into your email platform (ConvertKit, MailerLite, etc.)</li>
              <li><strong>4. Go live</strong> — Start posting on day 1 according to calendar</li>
              <li><strong>5. Engage</strong> — Reply to comments, build community</li>
            </ol>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-stone-200 pt-12 pb-12 text-center text-sm text-stone-400">
          <p>Built with intention. Designed for impact.</p>
        </div>

      </div>
    </div>
  )
}
