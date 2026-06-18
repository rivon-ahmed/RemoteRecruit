export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* Background image */}
      <img
        src="/Gemini_Generated_Image_ih07pdih07pdih07.png"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-top"
      />

      {/* Main content */}
      <div className="relative z-10 max-w-4xl mx-auto px-8 sm:px-12 md:px-16 text-center pt-24 pb-48 animate-on-scroll is-visible">
        <h1
          className="text-white mb-6"
          style={{
            fontFamily: 'Poppins, sans-serif',
            fontWeight: 700,
            fontSize: '53px',
            lineHeight: '68px',
            letterSpacing: '0px',
            textAlign: 'center',
          }}
        >
          RemoteRecruit&apos;s Difference
        </h1>
        <p
          className="text-white/85 max-w-2xl mx-auto"
          style={{
            fontFamily: 'Poppins, sans-serif',
            fontWeight: 500,
            fontSize: '20px',
            lineHeight: '32px',
            letterSpacing: '0px',
            textAlign: 'center',
          }}
        >
          RemoteRecruit is connecting the world with an easy-to-use platform that lets
          full-time, part-time, and freelance workers showcase their talents to
          businesses that need them. With no paywalls, no fees, and no barriers,
          there&apos;s nothing but you, your talents, and the next step in your career.
        </p>
      </div>
    </section>
  )
}
