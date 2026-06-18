import { useScrollAnimation } from '../hooks/useScrollAnimation'


export default function HelpCTA() {
  const [ref, isVisible] = useScrollAnimation()

  return (
    <section
      id="contact"
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #1C3A82 0%, #2B52A8 50%, #3668D8 100%)' }}
      aria-label="Get started CTA section"
    >
      {/* Decorative circles */}
      <div className="absolute top-0 left-0 w-80 h-80 rounded-full opacity-10" style={{ background: 'radial-gradient(circle, #4BBEC8, transparent)', transform: 'translate(-40%, -40%)' }} aria-hidden="true" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full opacity-10" style={{ background: 'radial-gradient(circle, #6A8FE0, transparent)', transform: 'translate(40%, 40%)' }} aria-hidden="true" />

      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-6 lg:px-10 animate-on-scroll ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left: App Screenshot */}
          <div className="order-2 lg:order-1 flex justify-center">
            <div className="rounded-2xl shadow-2xl overflow-hidden border border-white/20 max-w-xs w-full">
              <img
                src="/e7843951ef2e446c079c88628a046de593aca411.png"
                alt="RemoteRecruit app showing Let's Find Work job listing interface"
                className="w-full h-auto object-cover"
                loading="lazy"
                width="400"
                height="500"
              />
            </div>
          </div>

          {/* Right: CTA Text */}
          <div className="order-1 lg:order-2 text-center lg:text-left">
            <p className="text-teal text-sm font-bold uppercase tracking-widest mb-3">
              Are you ready?
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-5">
              Help is only a few clicks away!
            </h2>
            <p className="text-white/75 text-base md:text-lg leading-relaxed mb-8">
              Click below to get set up super quickly and the easy too!
            </p>
            <a
              href="#signup"
              className="inline-block px-10 py-4 bg-teal text-white font-bold rounded-full shadow-lg hover:bg-teal-dark hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 uppercase tracking-wide text-sm"
            >
              Get Started
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
