export default function Logo({ className = '', height = 48 }) {
  return (
    <img
      src="/Logo.png"
      alt="RemoteRecruit"
      height={height}
      style={{ height: `${height}px`, width: 'auto', display: 'block' }}
      className={className}
    />
  )
}
