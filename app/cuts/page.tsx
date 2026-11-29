import { ArrowUpRight, MapPin, Phone } from "lucide-react";

const cuts = [
  { name: "Low Fade", detail: "Sauberer Übergang an den Seiten und ein natürlicher Look oben.", image: "/cuts/fade.jpg", alt: "Low Fade beim Barber" },
  { name: "Taper Fade", detail: "Dezenter Übergang an Schläfen und Nacken, elegant und vielseitig.", image: "/cuts/taper.jpg", alt: "Taper Fade beim Barber" },
  { name: "Buzz Cut", detail: "Kurz, klar und pflegeleicht mit einer präzisen Kontur.", image: "/cuts/buzz.jpg", alt: "Buzz Cut im Barbershop" },
  { name: "Textured Crop", detail: "Struktur und Bewegung oben mit einem modernen Fade an den Seiten.", image: "/cuts/textured-crop.jpg", alt: "Textured Crop Haarschnitt" },
  { name: "Pompadour", detail: "Volumen oben, klare Seiten und ein klassischer Auftritt.", image: "/cuts/pompadour.jpg", alt: "Pompadour Haarschnitt" },
];

const mapsUrl = "https://www.google.com/maps/search/?api=1&query=One+Place+Coiffeur%2C+Kirchweg+2%2C+2552+Orpund";

function Logo() {
  return <span className="logo"><img src="/orpund-logo-reference.png" alt="" /><span><strong>ONE PLACE</strong><small>COIFFEUR</small></span></span>;
}

function Header() {
  return <header className="siteHeader"><a href="/" aria-label="One Place Coiffeur Startseite"><Logo /></a><nav className="nav" aria-label="Hauptnavigation"><a href="/">Startseite</a><a href="/cuts" aria-current="page">Cuts</a><a href="/standort">Standort</a><a href="/kontakt">Kontakt</a></nav><a className="goldButton headerBooking" href="/?book=1">Termin buchen</a></header>;
}

function Footer() {
  return <footer className="siteFooter"><div className="footerBrand"><Logo /><p>Haarschnitt · Bart · Augenbrauen · Kinder</p><p>Präzise Schnitte und persönliche Beratung in Orpund.</p></div><div className="footerColumn"><h3>Navigation</h3><a href="/">Startseite</a><a href="/cuts">Cuts</a><a href="/standort">Standort</a><a href="/kontakt">Kontakt</a></div><div className="footerColumn"><h3>Kontakt</h3><a href={mapsUrl} target="_blank" rel="noreferrer">Kirchweg 2, 2552 Orpund</a><a href="tel:+41323551222">032 355 12 22</a><a href="/impressum">Impressum</a></div><div className="footerColumn"><h3>Öffnungszeiten</h3><span>Mo bis Fr&nbsp;&nbsp;09:00 bis 19:00</span><span>Samstag&nbsp;&nbsp;&nbsp;&nbsp;09:00 bis 17:00</span><span>Sonntag&nbsp;&nbsp;&nbsp;&nbsp;Geschlossen</span></div><div className="footerBottom"><span>© 2026 One Place Coiffeur. Alle Rechte vorbehalten.</span><span>Bilder: Unsplash</span></div></footer>;
}

export default function CutsPage() {
  return <main className="subpage"><Header /><section className="subpageHero"><p className="kicker">INSPIRATION</p><h1>Finde deinen<br /><em>nächsten Cut.</em></h1><p>Von cleanen Fades bis zum klassischen Pompadour. Zeig uns deinen Favoriten oder lass dich direkt im Salon beraten.</p><div className="subpageActions"><a className="outlineButton" href="/standort"><MapPin size={18} /> Standort ansehen</a></div></section><section className="cutsSection"><div className="sectionIntro singleIntro"><p className="kicker">DIE BELIEBTESTEN STYLES</p><h2>Fünf Looks.<br /><em>Ein sauberer Finish.</em></h2><p>Diese Beispiele helfen dir bei der Auswahl. Jeder Cut wird bei One Place Coiffeur an deine Gesichtsform und dein Haar angepasst.</p></div><div className="cutGrid">{cuts.map((cut, index) => <article className={`cutCard ${index === 0 ? "cutFeature" : ""}`} key={cut.name}><div className="cutImage"><img src={cut.image} alt={cut.alt} /><span>0{index + 1}</span></div><div className="cutCopy"><p className="kicker">{index === 0 ? "MODERN" : index === 1 ? "CLEAN" : index === 2 ? "KLASSISCH" : index === 3 ? "TEXTUR" : "SIGNATURE"}</p><h3>{cut.name}</h3><p>{cut.detail}</p><a href="/?book=1" aria-label={`${cut.name} buchen`}>Diesen Cut buchen <ArrowUpRight size={17} /></a></div></article>)}</div></section><section className="cutCta"><div><p className="kicker">NOCH UNSICHER?</p><h2>Wir finden den<br /><em>richtigen Stil.</em></h2></div><div><p>Bring einfach ein Referenzbild mit. Wir beraten dich ehrlich und setzen den Look passend zu dir um.</p></div></section><Footer /></main>;
}
