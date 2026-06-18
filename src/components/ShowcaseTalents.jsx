import { useScrollAnimation } from '../hooks/useScrollAnimation'


export default function ShowcaseTalents() {
  const [leftRef, leftVisible] = useScrollAnimation()
  const [rightRef, rightVisible] = useScrollAnimation()

  return (
    <section
      id="candidates"
      className="py-24 lg:py-32 bg-white"
      aria-label="Showcase Your Talents section"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left: Text */}
          <div
            ref={leftRef}
            className={`animate-on-scroll-left ${leftVisible ? 'is-visible' : ''}`}
          >
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-teal border border-teal/30 bg-teal/10 rounded-full px-4 py-1.5 mb-5">
              Candidate Profile
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-navy leading-tight mb-6">
              Showcase Your Talents
            </h2>
            <p className="text-gray-500 text-base md:text-lg leading-relaxed mb-8">
              Personalize your profile with everything that makes you unique. Add an
              introductory video and other media for a personal touch that stands out
              to employers and candidates.
            </p>
            <a
              href="#signup"
              className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-primary-light transition-colors"
            >
              Create Your Profile
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>

          {/* Right: Profile Screenshot */}
          <div
            ref={rightRef}
            className={`animate-on-scroll-right ${rightVisible ? 'is-visible' : ''}`}
          >
            <div className="relative max-w-sm mx-auto lg:mx-0 lg:ml-auto">
              <span className="dot-pulse absolute -top-4 -right-4 w-4 h-4 bg-teal/30 rounded-full" aria-hidden="true" />
              <span className="dot-pulse absolute bottom-4 -left-5 w-3 h-3 bg-primary/20 rounded-full" aria-hidden="true" style={{ animationDelay: '1s' }} />
              <div className="rounded-2xl shadow-2xl overflow-hidden border border-gray-100">
                <img
                  src="/093143066a0755f54b00b4e3297b09f3b9e4136a.png"
                  alt="RemoteRecruit candidate profile page showing Dylan Hodges, Front End Developer"
                  className="w-full h-auto object-cover"
                  loading="lazy"
                  width="600"
                  height="700"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
