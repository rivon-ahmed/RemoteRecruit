import Logo from './Logo'

const socialLinks = [
  {
    name: 'Facebook',
    href: '#',
    icon: <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />,
  },
  {
    name: 'Instagram',
    href: '#',
    icon: (
      <>
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </>
    ),
  },
  {
    name: 'X',
    href: '#',
    icon: <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />,
  },
  {
    name: 'Twitter',
    href: '#',
    icon: <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />,
  },
  {
    name: 'LinkedIn',
    href: '#',
    icon: <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z" />,
  },
  {
    name: 'Snapchat',
    href: '#',
    icon: <path d="M12 2C8.5 2 6 4.5 6 8v1c-.5 0-1 .3-1 .8 0 .4.2.7.5.9-.3.8-1 1.3-1.5 1.8-.2.2-.2.5 0 .7.6.5 2 .8 3.5.8.5.8 1.5 1 2.5 1s2-.2 2.5-1c1.5 0 2.9-.3 3.5-.8.2-.2.2-.5 0-.7-.5-.5-1.2-1-1.5-1.8.3-.2.5-.5.5-.9 0-.5-.5-.8-1-.8V8c0-3.5-2.5-6-6-6z" />,
  },
]

export default function Footer() {
  return (
    <footer
      className="text-white"
      style={{ background: 'linear-gradient(180deg, #1C3A82 0%, #152d6e 100%)' }}
      role="contentinfo"
      id="footer"
    >
      {/* Main row: logo + social icons */}
      <div className="max-w-6xl mx-auto px-6 lg:px-10 py-10 flex items-center justify-between">
        <Logo />

        <div className="flex items-center gap-3" role="list" aria-label="Social media links">
          {socialLinks.map(social => (
            <a
              key={social.name}
              href={social.href}
              aria-label={social.name}
              role="listitem"
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
              style={{ background: 'rgba(255,255,255,0.15)' }}
            >
              <svg
                className="w-4 h-4 text-white"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                {social.icon}
              </svg>
            </a>
          ))}
        </div>
      </div>

      {/* Bottom center icon */}
      <div className="pb-6 flex justify-center">
        <img
          src="/ade7ac49f7fdef148a91c4fd4ad30d692d01437f.png"
          alt="RemoteRecruit"
          className="w-8 h-8 object-contain opacity-80"
        />
      </div>
    </footer>
  )
}
