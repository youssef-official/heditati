import ConnectionStatus from "./components/ConnectionStatus";

const CURRENT_YEAR = new Date().getFullYear();

function GiftArt() {
  return (
    <svg
      className="hero-art"
      viewBox="0 0 320 320"
      role="img"
      aria-label="رسمة صندوق هدية"
    >
      <defs>
        <linearGradient id="box" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8f3a4b" />
          <stop offset="100%" stopColor="#6b2433" />
        </linearGradient>
      </defs>
      <circle cx="160" cy="160" r="146" fill="#f3e7d7" />
      <circle cx="252" cy="72" r="28" fill="#e7c98f" opacity="0.7" />
      <circle cx="64" cy="246" r="18" fill="#d9a441" opacity="0.55" />
      <rect x="78" y="140" width="164" height="122" rx="14" fill="url(#box)" />
      <rect x="64" y="112" width="192" height="44" rx="12" fill="#9c4456" />
      <rect x="146" y="112" width="28" height="150" fill="#e0b25c" />
      <path
        d="M160 114c-18-34-66-34-66-8 0 16 30 14 46 12-16 2-40 8-36-14 6-26 46-18 56 10Z"
        fill="#e0b25c"
      />
      <path
        d="M160 114c18-34 66-34 66-8 0 16-30 14-46 12 16 2 40 8 36-14-6-26-46-18-56 10Z"
        fill="#e0b25c"
      />
      <circle cx="160" cy="114" r="12" fill="#f0cd86" />
    </svg>
  );
}

export default function App() {
  return (
    <div className="page">
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="/" aria-label="هديتي — الصفحة الرئيسية">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
                <path
                  d="M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7c-1.5-3-6-3-6-.5C6 8.5 9 8.5 12 7Zm0 0c1.5-3 6-3 6-.5 0 2-3 2-6 .5Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="brand-name">هديتي</span>
          </a>
          <nav className="site-nav" aria-label="التنقل الرئيسي">
            <a href="#hero">الرئيسية</a>
            <span className="site-nav__soon">المنتجات · قريبًا</span>
            <span className="site-nav__soon">التصنيفات · قريبًا</span>
          </nav>
        </div>
      </header>

      <main>
        <section id="hero" className="hero">
          <div className="container hero-inner">
            <div className="hero-copy">
              <span className="eyebrow">متجر الهدايا</span>
              <h1>
                هدية من القلب
                <br />
                <span className="accent">تفرّح القلب</span>
              </h1>
              <p className="lead">
                في «هديتي» بنختار لك هدية تناسب كل مناسبة — أعراس، أعياد ميلاد،
                تخرج، وكل لحظة تستاهل تُحتفل بها. النسخة الأولية جاهزة،
                والتفاصيل قادمة.
              </p>
              <div className="hero-actions">
                <button className="btn btn--primary" type="button">
                  اكتشف الهدايا
                </button>
                <button className="btn btn--ghost" type="button">
                  تواصل معنا
                </button>
              </div>
            </div>
            <div className="hero-visual">
              <div className="hero-card">
                <GiftArt />
                <p className="hero-card__caption">لأن الهدية الصغيرة أحيانًا تقول كل الكلام</p>
              </div>
            </div>
          </div>
        </section>

        <section className="container section">
          <ConnectionStatus />
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>© {CURRENT_YEAR} هديتي</span>
          <span className="footer-note">نسخة أولية — قيد التجهيز</span>
        </div>
      </footer>
    </div>
  );
}
