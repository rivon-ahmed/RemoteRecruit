import { useScrollAnimation } from '../hooks/useScrollAnimation'

const premiumFeatures = [
  'Up to 20 active job posts',
  'Managing resume database',
  'Unlimited Jobs',
  'Live Applications',
  'Unlimited access to candidates',
]

export default function FeeFree() {
  const [leftRef, leftVisible] = useScrollAnimation()
  const [rightRef, rightVisible] = useScrollAnimation()

  return (
    <section
      id="employers"
      className="py-24 lg:py-32 bg-primary-50"
      aria-label="Fee Free section"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left: Premium Card Mockup */}
          <div
            ref={leftRef}
            className={`animate-on-scroll-left ${leftVisible ? 'is-visible' : ''}`}
          >
            <div className="relative max-w-sm mx-auto lg:mx-0">
              <span className="dot-pulse absolute -top-5 left-1/2 w-5 h-5 bg-primary/20 rounded-full" aria-hidden="true" />

              <div className="bg-white rounded-2xl shadow-2xl border border-primary/10 overflow-hidden">
                {/* Card top */}
                <div className="bg-primary px-6 py-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-white/60">Plan</span>
                  <p className="text-xl font-extrabold text-white mt-0.5">Premium</p>
                </div>
                {/* Features list */}
                <div className="px-6 py-5">
                  <ul className="space-y-3" role="list" aria-label="Premium features">
                    {premiumFeatures.map(feat => (
                      <li key={feat} className="flex items-start gap-3">
                        <svg className="w-5 h-5 text-teal shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-sm text-gray-700">{feat}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Recruiter avatar */}
                  <div className="mt-5 pt-4 border-t border-gray-100 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                      <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-navy">Starting From</p>
                      <p className="text-lg font-extrabold text-primary">$79.99 <span className="text-xs font-medium text-gray-400">/ month</span></p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Text */}
          <div
            ref={rightRef}
            className={`animate-on-scroll-right ${rightVisible ? 'is-visible' : ''}`}
          >
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-teal border border-teal/30 bg-teal/10 rounded-full px-4 py-1.5 mb-5">
              Actually, Try Free!
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-navy leading-tight mb-6">
              Fee-Free Forever
            </h2>
            <p className="text-gray-500 text-base md:text-lg leading-relaxed mb-8">
              We don&apos;t charge you fees and we don&apos;t put up paywalls. We&apos;re
              the bridge that connects job opportunities with the best candidates, with no
              middleman needed.
            </p>
            <a
              href="#signup"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary text-white font-bold rounded-full shadow-lg hover:bg-primary-dark hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Get Started Free
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
