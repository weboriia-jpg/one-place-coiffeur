import { Clock3, MapPin, Phone, Route } from "lucide-react";

const mapsUrl = "https://www.google.com/maps/search/?api=1&query=One+Place+Coiffeur%2C+Kirchweg+2%2C+2552+Orpund";
const directionsUrl = "https://www.google.com/maps/dir/?api=1&destination=Kirchweg+2%2C+2552+Orpund&travelmode=driving";

function Logo() {
  return <span className="logo"><img src="/orpund-logo-reference.png" alt="" /><span><strong>ONE PLACE</strong><small>COIFFEUR</small></span></span>;
}

function Header() {
  return <header className="siteHeader"><a href="/" aria-label="One Place Coiffeur Startseite"><Logo /></a><nav className="nav" aria-label="Hauptnavigation"><a href="/">Startseite</a><a href="/cuts">Cuts</a><a href="/standort" aria-current="page">Standort</a><a href="/kontakt">Kontakt</a></nav><a className="goldButton headerBooking" href="/?book=1">Termin buchen</a></header>;
}

function Footer() {
  return <footer className="siteFooter"><div className="footerBrand"><Logo /><p>Haarschnitt · Bart · Augenbrauen · Kinder</p><p>Präzise Schnitte und persönliche Beratung in Orpund.</p></div><div className="footerColumn"><h3>Navigation</h3><a href="/">Startseite</a><a href="/cuts">Cuts</a><a href="/standort">Standort</a><a href="/kontakt">Kontakt</a></div><div className="footerColumn"><h3>Kontakt</h3><a href={mapsUrl} target="_blank" rel="noreferrer">Kirchweg 2, 2552 Orpund</a><a href="tel:+41323551222">032 355 12 22</a><a href="/impressum">Impressum</a></div><div className="footerColumn"><h3>Öffnungszeiten</h3><span>Mo bis Fr&nbsp;&nbsp;09:00 bis 19:00</span><span>Samstag&nbsp;&nbsp;&nbsp;&nbsp;09:00 bis 17:00</span><span>Sonntag&nbsp;&nbsp;&nbsp;&nbsp;Geschlossen</span></div><div className="footerBottom"><span>© 2026 One Place Coiffeur. Alle Rechte vorbehalten.</span><span>Bilder: Unsplash</span></div></footer>;
}

export default function StandortPage() {
  return <main className="subpage"><Header /><section className="locationHero"><div><p className="kicker">HIER FINDEST DU UNS</p><h1>Vorbeikommen<br /><em>oder anrufen.</em></h1><p>Du findest One Place Coiffeur mitten in Orpund. Öffne den Standort direkt in Google Maps und starte deine Route.</p></div><div className="locationHeroMeta"><span><MapPin /> Kirchweg 2<br />2552 Orpund</span><span><Phone /> 032 355 12 22</span></div></section><section className="locationSection"><div className="locationInfo"><div className="infoCard"><span className="infoIcon"><MapPin /></span><div><p>ADRESSE</p><strong>Kirchweg 2<br />2552 Orpund</strong></div></div><div className="infoCard"><span className="infoIcon"><Phone /></span><div><p>TELEFON</p><strong><a href="tel:+41323551222">032 355 12 22</a></strong></div></div><div className="infoCard"><span className="infoIcon"><MapPin /></span><div><p>BUCHUNG</p><strong><a href="/?book=1">Online Termin reservieren</a></strong></div></div><div className="infoCard"><span className="infoIcon"><Clock3 /></span><div><p>ÖFFNUNGSZEITEN</p><strong>Mo bis Fr&nbsp;&nbsp;09:00 bis 19:00<br />Samstag&nbsp;&nbsp;&nbsp;&nbsp;09:00 bis 17:00<br />Sonntag&nbsp;&nbsp;&nbsp;&nbsp;Geschlossen</strong></div></div></div><div className="mapCard"><div className="mapVisual"><div className="mapGrid" /><span className="mapRoad roadA" /><span className="mapRoad roadB" /><span className="mapPin"><MapPin /></span><span className="mapLabel">One Place Coiffeur<br /><small>Kirchweg 2, 2552 Orpund</small></span></div><div className="mapCardBottom"><div><h2>One Place Coiffeur</h2><p>Kirchweg 2, 2552 Orpund</p></div><a className="goldButton" href={directionsUrl} target="_blank" rel="noreferrer"><Route size={18} /> Route anzeigen</a></div></div></section><section className="locationNote"><p className="kicker">GUT ZU WISSEN</p><h2>Termin oder<br /><em>spontan vorbeikommen.</em></h2><p>Online reservieren ist am einfachsten. Wenn du spontan vorbeikommen möchtest, ruf kurz an, damit wir dir die aktuelle Wartezeit sagen können.</p></section><Footer /></main>;
}
