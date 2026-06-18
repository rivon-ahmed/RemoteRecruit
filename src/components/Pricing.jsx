import { useScrollAnimation } from '../hooks/useScrollAnimation'

const freePlan = {
  features: [
    { text: '1 Active Job', available: true },
    { text: 'Basic List Placement', available: true },
    { text: 'Unlimited Job Applicants', available: false },
    { text: 'Invite Anyone to Apply to Your Jobs', available: false },
  ],
}

const premiumPlan = {
  price: '$79.99',
  features: [
    { text: 'Unlimited Job Posts', available: true },
    { text: 'Instant Job Post Approval', available: true },
    { text: 'Premium List Placement', available: true },
    { text: 'Unlimited Job Applicants', available: true },
  ],
}

function CheckIcon() {
  return (
    <span
      className="w-6 h-6 rounded-full flex items-center justify-center shrink-0"
      style={{ background: '#2B52A8' }}
    >
      <svg width="12" height="9" viewBox="0 0 12 9" fill="none" aria-hidden="true">
        <path d="M1 4.5l3.5 3.5 6.5-7" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  )
}

function XIcon() {
  return (
    <span className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 bg-gray-300">
      <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
        <path d="M1.5 1.5l7 7M8.5 1.5l-7 7" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    </span>
  )
}

export default function Pricing() {
  const [ref, isVisible] = useScrollAnimation()

  return (
    <section
      className="py-24 lg:py-32 relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #1e4a9a 0%, #1C3A82 50%, #152d6e 100%)' }}
      aria-label="Pricing section"
    >
      {/* Left wave decorations */}
      <div
        className="absolute pointer-events-none"
        style={{
          left: '-70px',
          top: '35%',
          width: '220px',
          height: '380px',
          borderRadius: '80px',
          background: 'rgba(54, 104, 216, 0.35)',
          transform: 'rotate(-18deg)',
          zIndex: 0,
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          left: '-110px',
          top: '55%',
          width: '200px',
          height: '320px',
          borderRadius: '70px',
          background: 'rgba(75, 190, 200, 0.18)',
          transform: 'rotate(-10deg)',
          zIndex: 0,
        }}
      />

      {/* Right wave decorations */}
      <div
        className="absolute pointer-events-none"
        style={{
          right: '-70px',
          top: '30%',
          width: '220px',
          height: '380px',
          borderRadius: '80px',
          background: 'rgba(18, 33, 62, 0.6)',
          transform: 'rotate(18deg)',
          zIndex: 0,
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          right: '-110px',
          top: '50%',
          width: '200px',
          height: '320px',
          borderRadius: '70px',
          background: 'rgba(28, 58, 130, 0.5)',
          transform: 'rotate(10deg)',
          zIndex: 0,
        }}
      />

      <div
        ref={ref}
        className={`max-w-5xl mx-auto px-6 lg:px-10 relative z-10 animate-on-scroll ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-4">
            Help Is One Click Away
          </h2>
          <p className="text-white/70 text-base md:text-lg">
            Choose the plan that works best for you. Upgrade or cancel anytime.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">

          {/* Free Plan Card */}
          <div
            className="rounded-2xl overflow-hidden flex flex-col shadow-2xl"
            role="article"
            aria-label="Free plan"
          >
            <div className="flex flex-1 bg-white">
              {/* Left: plan identity */}
              <div
                className="w-32 shrink-0 flex flex-col items-center justify-center py-8 px-3"
                style={{ background: '#d0e2f0' }}
              >
                <span
                  className="text-4xl font-extrabold leading-none"
                  style={{ color: '#4BBEC8' }}
                >
                  Free
                </span>
                <span className="text-gray-500 text-sm mt-2 font-medium">Basic</span>
              </div>

              {/* Right: features */}
              <div className="flex-1 px-5 py-6">
                <ul className="space-y-4" role="list" aria-label="Free plan features">
                  {freePlan.features.map(feat => (
                    <li key={feat.text} className="flex items-start gap-3">
                      {feat.available ? <CheckIcon /> : <XIcon />}
                      <span
                        className={`text-sm leading-snug pt-0.5 ${
                          feat.available ? 'font-semibold text-gray-800' : 'text-gray-400'
                        }`}
                      >
                        {feat.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Button */}
            <div className="px-5 pb-5 pt-3 bg-white">
              <a
                href="#signup"
                className="block w-full text-center py-3.5 rounded-full font-bold text-sm transition-all duration-300 hover:bg-primary hover:text-white hover:shadow-lg"
                style={{
                  border: '2px solid #2B52A8',
                  color: '#1C3A82',
                }}
              >
                Get Started
              </a>
            </div>
          </div>

          {/* Premium Plan Card */}
          <div
            className="rounded-2xl overflow-hidden flex flex-col shadow-2xl"
            role="article"
            aria-label="Premium plan"
          >
            <div className="flex flex-1 bg-white">
              {/* Left: plan identity */}
              <div className="w-36 shrink-0 flex flex-col items-center justify-center py-8 px-4 gap-2 bg-white">
                {/* Badge */}
                <div
                  className="flex items-center gap-1.5 rounded-full px-3 py-1.5"
                  style={{ background: 'linear-gradient(135deg, #1C3A82, #4BBEC8)' }}
                >
                  <img
                    src="/ade7ac49f7fdef148a91c4fd4ad30d692d01437f.png"
                    alt=""
                    aria-hidden="true"
                    className="w-4 h-4 object-contain"
                  />
                  <span className="text-white text-xs font-bold">Premium</span>
                </div>

                {/* Price */}
                <span
                  className="text-4xl font-extrabold leading-none mt-1"
                  style={{ color: '#12213E' }}
                >
                  $79.99
                </span>
                <span className="text-gray-500 text-xs font-medium">Per Month</span>
              </div>

              {/* Right: features */}
              <div className="flex-1 px-5 py-6">
                <ul className="space-y-4" role="list" aria-label="Premium plan features">
                  {premiumPlan.features.map(feat => (
                    <li key={feat.text} className="flex items-start gap-3">
                      <CheckIcon />
                      <span className="text-sm font-semibold text-gray-800 leading-snug pt-0.5">
                        {feat.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Button */}
            <div className="px-5 pb-5 pt-3 bg-white">
              <a
                href="#signup"
                className="block w-full text-center py-3.5 rounded-full font-bold text-sm text-white transition-all duration-300 hover:opacity-90 hover:shadow-lg"
                style={{ background: 'linear-gradient(135deg, #12213E, #1C3A82)' }}
              >
                Get Started
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
