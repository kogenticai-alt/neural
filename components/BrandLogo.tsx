export function BrandLogo() {
  return (
    <a href="#home" className="brand" aria-label="Neural Investments home">
      <svg className="brand-symbol" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <path
          d="M7 30V10L20 25L33 10V30M7 10L33 30M7 30L33 10"
          stroke="currentColor"
          strokeWidth="1.3"
        />
        <circle cx="7" cy="30" r="2.6" fill="currentColor" />
        <circle cx="7" cy="10" r="2.6" fill="currentColor" />
        <circle cx="20" cy="25" r="2.6" fill="currentColor" />
        <circle cx="33" cy="10" r="2.6" fill="currentColor" />
        <circle cx="33" cy="30" r="2.6" fill="currentColor" />
      </svg>
      <span>
        Neural Investments<span className="text-gold">.</span>
      </span>
    </a>
  );
}
