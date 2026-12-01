import Image from "next/image";
import {
  MapPin,
  MessageCircle,
  Utensils,
  Camera,
  ChevronDown,
} from "lucide-react";
import {
  business as b,
  directionsUrl,
  inquiryUrl,
  photos,
} from "@/config/business";
import PackageCarousel from "@/components/PackageCarousel";
import Header from "@/components/Header";
import Wordmark from "@/components/Wordmark";
import { siteUrl } from "./site-url";

function Photo({ name, sizes }: { name: string; sizes: string }) {
  return (
    <Image src={photos[name].src} alt={photos[name].alt} fill sizes={sizes} />
  );
}
function Inquiry({ children }: { children: React.ReactNode }) {
  return (
    <a className="btn green" href={inquiryUrl}>
      <MessageCircle />
      {children}
    </a>
  );
}
export default function Home() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: b.name,
    sameAs: [b.facebook],
    url: siteUrl,
    address: {
      "@type": "PostalAddress",
      addressLocality: b.locality,
      addressRegion: b.region,
      addressCountry: b.countryCode,
    },
  };
  const wa = b.whatsapp?.replace(/[\s()+-]/g, "");
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <a href="#main" className="skip">
        {b.labels.skip}
      </a>
      <Header />
      <main id="main">
        <section id="home" tabIndex={-1} className="hero">
          <Image
            src={photos.hero.src}
            alt={photos.hero.alt}
            fill
            preload
            sizes="100vw"
            className="hero-photo"
          />
          <div className="wrap hero-inner">
            <div className="hero-text">
              <p className="eyebrow gold">{b.hero.eyebrow}</p>
              <h1>
                {b.hero.title}
                <em>{b.hero.accent}</em>
              </h1>
              <p className="lead">{b.hero.copy}</p>
              <div className="actions">
                <Inquiry>{b.hero.primary}</Inquiry>
                <a className="btn ghost" href="#services">
                  {b.hero.secondary}
                  <ChevronDown />
                </a>
              </div>
              <p className="location">
                <MapPin />
                {b.location}
              </p>
            </div>
          </div>
        </section>
        <section className="wrap intro">
          <span className="ornament" aria-hidden="true">
            <Utensils />
          </span>
          <p className="eyebrow">{b.intro.eyebrow}</p>
          <h2>{b.intro.title}</h2>
          <p>{b.intro.copy}</p>
        </section>
        <section id="services" tabIndex={-1} className="band">
          <div className="wrap section">
            <p className="eyebrow">{b.offerings.eyebrow}</p>
            <h2>{b.offerings.title}</h2>
            <p className="section-copy">{b.offerings.copy}</p>
            <div className="service-grid">
              {b.services
                .filter((s) => s.enabled)
                .map((s, i) => (
                  <a
                    key={s.title}
                    className={i < 2 ? "service featured" : "service compact"}
                    href={inquiryUrl}
                    aria-label={s.title + " — " + b.labels.details}
                  >
                    <div className="service-photo">
                      <Photo
                        name={s.image}
                        sizes={
                          i < 2 ? "(max-width: 640px) 92vw, 560px" : "100px"
                        }
                      />
                    </div>
                    <div>
                      <h3>{s.title}</h3>
                      <p>{s.description}</p>
                    </div>
                  </a>
                ))}
            </div>
          </div>
        </section>
        <section
          id="packages"
          tabIndex={-1}
          className="wrap section packages"
          aria-labelledby="packages-title"
        >
          <h2 id="packages-title">{b.packages.title}</h2>
          <p className="section-copy">{b.packages.copy}</p>
          <PackageCarousel sheets={b.packages.sheets} />
          <Inquiry>{b.packages.inquiry}</Inquiry>
        </section>
        <section id="about" tabIndex={-1} className="wrap split section">
          <div className="portrait">
            <Photo name="table" sizes="(max-width: 640px) 92vw, 550px" />
          </div>
          <div>
            <p className="eyebrow">{b.about.eyebrow}</p>
            <h2>{b.about.title}</h2>
            <p>{b.about.copy}</p>
            <p>{b.about.extra}</p>
            <Inquiry>{b.about.cta}</Inquiry>
          </div>
        </section>
        <section id="gallery" tabIndex={-1} className="band">
          <div className="wrap section">
            <p className="eyebrow">{b.gallery.eyebrow}</p>
            <h2>{b.gallery.title}</h2>
            <p className="section-copy">
              <Camera size={17} />
              {b.gallery.copy}
            </p>
            <div className="gallery">
              {b.gallery.images.map((name) => (
                <div key={name}>
                  <Photo name={name} sizes="(max-width: 640px) 90vw, 500px" />
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="contact" tabIndex={-1} className="contact">
          <div className="wrap split section">
            <div>
              <p className="eyebrow gold">{b.contact.eyebrow}</p>
              <h2>{b.contact.title}</h2>
              <p>{b.contact.copy}</p>
              <Inquiry>
                {b.messengerVerified
                  ? b.contact.messengerCta
                  : b.contact.facebookCta}
              </Inquiry>
            </div>
            <address>
              <MapPin />
              <p>{b.address}</p>
              <a href={directionsUrl}>{b.labels.directions}</a>
              {b.openingHours.verified && <p>{b.openingHours.text}</p>}
              {b.phone && <a href={"tel:" + b.phone}>{b.phone}</a>}
              {b.email && <a href={"mailto:" + b.email}>{b.email}</a>}
              {wa && /^[1-9]\d{6,14}$/.test(wa) && (
                <a href={"https://wa.me/" + wa}>WhatsApp</a>
              )}
            </address>
          </div>
        </section>
      </main>
      <footer className="wrap">
        <Wordmark />
        <p>{b.tagline}</p>
        <nav aria-label="Footer">
          {b.nav.map((n) => (
            <a href={n.url} key={n.url}>
              {n.label}
            </a>
          ))}
          <a href={b.facebook}>{b.labels.facebook}</a>
        </nav>
        <small>
          © {new Date().getFullYear()} {b.name} · {b.address}
          {b.openingHours.verified && " · " + b.openingHours.text}
        </small>
      </footer>
    </>
  );
}
