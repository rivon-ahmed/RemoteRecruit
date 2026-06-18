import { useScrollAnimation } from '../hooks/useScrollAnimation'

const faqs = [
  {
    question: 'Do I have to sign a long-term contract?',
    answer:
      'No long-term contracts required. RemoteRecruit operates on a flexible, month-to-month basis. You can upgrade, downgrade, or cancel your plan at any time without penalties or hidden fees.',
  },
  {
    question: 'Can I pay for a whole year?',
    answer:
      'Yes! We offer annual billing which gives you two months free compared to monthly billing. Simply select the annual option when choosing your plan and enjoy uninterrupted access all year long.',
  },
  {
    question: 'What if I need help?',
    answer:
      'Our support team is available 24/7 to assist you. You can reach us via live chat, email, or our comprehensive help center. Premium users also get access to dedicated account management.',
  },
]

export default function FAQ() {
  const [ref, isVisible] = useScrollAnimation()

  return (
    <section
      className="bg-white"
      style={{ padding: '96px 0' }}
      aria-label="Common Questions section"
    >
      <div
        ref={ref}
        className={`max-w-3xl mx-auto animate-on-scroll ${isVisible ? 'is-visible' : ''}`}
        style={{ padding: '0 48px' }}
      >
        {/* Heading */}
        <h2
          style={{
            fontFamily: 'Poppins, sans-serif',
            fontWeight: 500,
            fontSize: '40px',
            lineHeight: '52px',
            letterSpacing: '0px',
            color: '#12213E',
            marginBottom: '48px',
          }}
        >
          Common Questions
        </h2>

        {/* FAQ list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
          {faqs.map((faq) => (
            <div key={faq.question}>
              <p
                style={{
                  fontFamily: 'Poppins, sans-serif',
                  fontWeight: 500,
                  fontSize: '19px',
                  lineHeight: '35px',
                  letterSpacing: '0px',
                  color: '#12213E',
                  marginBottom: '8px',
                }}
              >
                {faq.question}
              </p>
              <p
                style={{
                  fontFamily: 'Poppins, sans-serif',
                  fontWeight: 400,
                  fontSize: '19px',
                  lineHeight: '35px',
                  letterSpacing: '0px',
                  color: '#6B7280',
                }}
              >
                {faq.answer}
              </p>
            </div>
          ))}
        </div>

        {/* More Questions button */}
        <div style={{ marginTop: '48px' }}>
          <a
            href="#contact"
            style={{
              display: 'inline-block',
              padding: '12px 28px',
              border: '2px solid #2B52A8',
              borderRadius: '12px',
              color: '#2B52A8',
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 600,
              fontSize: '14px',
              textDecoration: 'none',
              transition: 'all 0.2s',
            }}
            onMouseOver={e => { e.currentTarget.style.background = '#2B52A8'; e.currentTarget.style.color = '#fff'; }}
            onMouseOut={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#2B52A8'; }}
          >
            More Questions
          </a>
        </div>
      </div>
    </section>
  )
}
