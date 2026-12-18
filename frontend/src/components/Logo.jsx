export default function Logo({ size = 45, withText = true, href = '#home' }) {
  return (
    <a href={href} className="brand" aria-label="Effah Global home">
      <img
        src="/logo.jpeg"
        alt="Effah Global Digital Solutions logo"
        width={size}
        height={size}
        style={{ width: size, height: size, flexShrink: 0 }}
      />
      {withText && (
        <span>
          <span className="brand-name">Effah Global</span>
          <span className="brand-tagline">Digital Solutions</span>
        </span>
      )}
    </a>
  );
}
