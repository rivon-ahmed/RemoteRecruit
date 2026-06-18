import { useScrollAnimation } from '../hooks/useScrollAnimation'


export default function GlobalJobBoard() {
  const [leftRef, leftVisible] = useScrollAnimation()
  const [rightRef, rightVisible] = useScrollAnimation()

  return (
    <section
      id="about"
      className="py-24 lg:py-32 bg-white"
      aria-label="Global Job Board section"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left: Text */}
          <div
            ref={leftRef}
            className={`animate-on-scroll-left ${leftVisible ? 'is-visible' : ''}`}
          >
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-teal border border-teal/30 bg-teal/10 rounded-full px-4 py-1.5 mb-5">
              Global Reach
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-navy leading-tight mb-6">
              The First Fully Global Job Board, Anywhere, Ever
            </h2>
            <p className="text-gray-500 text-base md:text-lg leading-relaxed mb-8">
              RemoteRecruit connects candidates with opportunities around the world.
              With today&apos;s remote-first workforce, you need to be able to find
              the best jobs and the best people for them, wherever they may be.
            </p>
            <a
              href="#signup"
              className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-primary-light transition-colors"
            >
              Start Finding Talent
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>

          {/* Right: UI Mockup Screenshot */}
          <div
            ref={rightRef}
            className={`animate-on-scroll-right ${rightVisible ? 'is-visible' : ''}`}
          >
            <div className="relative">
              <span className="dot-pulse absolute -top-4 -right-4 w-5 h-5 bg-primary/20 rounded-full" aria-hidden="true" />
              <span className="dot-pulse absolute bottom-8 -left-6 w-4 h-4 bg-teal/30 rounded-full" aria-hidden="true" style={{ animationDelay: '1.5s' }} />
              <div className="rounded-2xl shadow-2xl overflow-hidden border border-gray-100">
                <img
                  src="/e7843951ef2e446c079c88628a046de593aca411.png"
                  alt="RemoteRecruit job board interface showing job listings with filters"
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
