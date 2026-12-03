import ThemeToggle from '@/components/theme-toggle';
import { getLandingData, type CulturalEvent } from '@/lib/api';

const programIconSources = [
  '/icons/program-protection.svg',
  '/icons/program-ecosystem.svg',
  '/icons/program-talent.svg',
  '/icons/program-digital.svg',
];

function formatDateRange(event: CulturalEvent) {
  const start = new Date(event.startAt);
  const end = new Date(event.endAt);
  const dateFormatter = new Intl.DateTimeFormat('id-ID', {
    timeZone: 'Asia/Jakarta',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  const timeFormatter = new Intl.DateTimeFormat('id-ID', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
  });
  const sameDay =
    new Intl.DateTimeFormat('id-ID', { timeZone: 'Asia/Jakarta' }).format(start) ===
    new Intl.DateTimeFormat('id-ID', { timeZone: 'Asia/Jakarta' }).format(end);

  if (sameDay) {
    return `${dateFormatter.format(start)} • ${timeFormatter.format(start)}–${timeFormatter.format(end)} WIB`;
  }

  return `${dateFormatter.format(start)} ${timeFormatter.format(start)} WIB — ${dateFormatter.format(end)} ${timeFormatter.format(end)} WIB`;
}

function dayOfMonth(isoDate: string) {
  return new Intl.DateTimeFormat('id-ID', {
    timeZone: 'Asia/Jakarta',
    day: '2-digit',
  }).format(new Date(isoDate));
}

function monthName(isoDate: string) {
  return new Intl.DateTimeFormat('id-ID', {
    timeZone: 'Asia/Jakarta',
    month: 'short',
  }).format(new Date(isoDate));
}

export default async function Home() {
  const { content, events, usingFallback } = await getLandingData();
  const featuredEvent = events.find((event) => event.featured) ?? events[0];

  return (
    <>
      <header className="site-header">
        <nav className="nav shell" aria-label="Navigasi utama">
          <a className="brand" href="#beranda" aria-label="Beranda Kementerian Kebudayaan">
            <img className="brand-mark" src="/icons/logo-mark.svg" alt="" aria-hidden="true" />
            <span>
              <strong>Kementerian</strong>
              <small>Kebudayaan</small>
            </span>
          </a>
          <div className="nav-links">
            <a href="#program">Program</a>
            <a href="#agenda">Agenda</a>
            <a href="#komitmen">Komitmen</a>
          </div>
          <div className="nav-actions">
            <ThemeToggle />
            <a className="nav-cta" href="#kolaborasi">
              Portal Layanan
            </a>
          </div>
        </nav>
      </header>

      <main id="beranda">
        <section className="hero shell section-grid">
          <div className="hero-copy">
            <p className="eyebrow">{content.hero.kicker}</p>
            <h1>{content.hero.title}</h1>
            <p className="hero-lead">{content.hero.subtitle}</p>
            <div className="hero-actions">
              <a className="button primary" href={content.hero.primaryCtaUrl}>
                {content.hero.primaryCtaLabel}
              </a>
              <a className="button secondary" href={content.hero.secondaryCtaUrl}>
                {content.hero.secondaryCtaLabel}
              </a>
            </div>
            <div className="hero-proof" aria-label="Sorotan layanan">
              <span>Data budaya</span>
              <span>Agenda publik</span>
              <span>Kolaborasi komunitas</span>
            </div>
          </div>

          <div className="hero-visual" aria-label="Ilustrasi budaya Nusantara">
            <div className="visual-card main-card">
              <div className="ornament ornament-one" />
              <div className="ornament ornament-two" />
              <p className="visual-kicker">Pemajuan Kebudayaan</p>
              <h2>Bhineka tunggal ika dalam gerak digital</h2>
              <p>
                Menghubungkan warisan masa lalu, praktik hidup hari ini, dan imajinasi budaya masa depan.
              </p>
              <div className="mini-event">
                <span className="mini-date">
                  <strong>{featuredEvent ? dayOfMonth(featuredEvent.startAt) : '—'}</strong>
                  <small>{featuredEvent ? monthName(featuredEvent.startAt) : ''}</small>
                </span>
                <span>
                  <small>Agenda terdekat</small>
                  <strong>{featuredEvent?.title ?? 'Segera hadir'}</strong>
                </span>
              </div>
            </div>
            <div className="floating-card card-one">
              <strong>350+</strong>
              <span>objek pemajuan</span>
            </div>
            <div className="floating-card card-two">
              <strong>38</strong>
              <span>provinsi terjangkau</span>
            </div>
          </div>
        </section>

        {usingFallback ? (
          <div className="shell">
            <p className="data-notice">
              Data API belum terbaca sepenuhnya, sehingga halaman menampilkan data cadangan. Jalankan backend Django
              untuk memakai data PostgreSQL.
            </p>
          </div>
        ) : null}

        <section className="stats-band" aria-label="Statistik pemajuan kebudayaan">
          <div className="shell stats-grid">
            {content.statistics.map((item) => (
              <article className="stat-card" key={`${item.value}-${item.label}`}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="shell section" id="program">
          <div className="section-heading">
            <p className="eyebrow">Program utama</p>
            <h2>Empat arah kerja untuk ekosistem budaya</h2>
            <p>
              Layanan dirancang agar pelaku budaya, komunitas, dan pemerintah daerah dapat bergerak dalam satu
              ekosistem yang saling terhubung.
            </p>
          </div>
          <div className="program-grid">
            {content.programs.map((program, index) => (
              <article className="program-card" key={program.title} style={{ borderTopColor: program.accent }}>
                <span className="program-number">0{index + 1}</span>
                <span className="program-icon" style={{ color: program.accent }}>
                  <img src={programIconSources[index % programIconSources.length]} alt="" aria-hidden="true" />
                </span>
                <h3>{program.title}</h3>
                <p>{program.summary}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="events-section" id="agenda">
          <div className="shell section">
            <div className="section-heading split-heading">
              <div>
                <p className="eyebrow">Agenda budaya</p>
                <h2>Kegiatan yang dapat diikuti publik</h2>
              </div>
              <a className="text-link" href="#kolaborasi">
                Usulkan agenda →
              </a>
            </div>
            <div className="event-list">
              {events.map((event) => (
                <article className={event.featured ? 'event-card featured' : 'event-card'} key={event.title}>
                  <div className="event-date" aria-hidden="true">
                    <strong>{dayOfMonth(event.startAt)}</strong>
                    <span>{monthName(event.startAt)}</span>
                  </div>
                  <div className="event-body">
                    <div className="event-meta">
                      <span>{event.category}</span>
                      <span>{event.mode}</span>
                      {event.featured ? <span className="featured-pill">Unggulan</span> : null}
                    </div>
                    <h3>{event.title}</h3>
                    <p>{event.summary}</p>
                    <div className="event-details">
                      <span>{formatDateRange(event)}</span>
                      <span>{event.location}</span>
                    </div>
                  </div>
                  <a className="event-action" href={event.registrationUrl}>
                    Daftar
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="shell section" id="komitmen">
          <div className="commitment-panel">
            <div className="section-heading compact">
              <p className="eyebrow">Komitmen layanan</p>
              <h2>Menghadirkan layanan budaya yang bermakna</h2>
            </div>
            <div className="commitment-grid">
              {content.commitments.map((item) => (
                <article key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="shell section final-cta" id="kolaborasi">
          <div>
            <p className="eyebrow">Kolaborasi nasional</p>
            <h2>Punya inisiatif budaya yang ingin ditumbuhkan?</h2>
            <p>
              Mulai dari dokumentasi tradisi, program komunitas, hingga digitalisasi koleksi—portal ini menjadi titik
              temu untuk membangun gerakan pemajuan kebudayaan.
            </p>
          </div>
          <a className="button primary light" href="mailto:layanan@example.test">
            Hubungi Tim Layanan
          </a>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell footer-grid">
          <div>
            <a className="brand footer-brand" href="#beranda">
              <img className="brand-mark" src="/icons/logo-mark.svg" alt="" aria-hidden="true" />
              <span>
                <strong>Kementerian</strong>
                <small>Kebudayaan</small>
              </span>
            </a>
            <p>Landing page pelatihan untuk arsitektur Next.js, Django, dan PostgreSQL.</p>
          </div>
          <div>
            <strong>Layanan</strong>
            <a href="#program">Program</a>
            <a href="#agenda">Agenda</a>
            <a href="#komitmen">Komitmen</a>
          </div>
          <div>
            <strong>Arsitektur</strong>
            <span>Frontend: localhost:3000</span>
            <span>Content API: localhost:8001</span>
            <span>Events API: localhost:8002</span>
          </div>
        </div>
      </footer>
    </>
  );
}
