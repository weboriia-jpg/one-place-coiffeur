"use client";

import {
  CalendarDays, Check, Clock3, MapPin, Menu, Minus, Phone, Plus,
  Scissors, Sparkles, UserRound, UsersRound, X,
} from "lucide-react";
import { FormEvent, useEffect, useMemo, useState } from "react";

type ServiceId = "haircut" | "beard" | "eyebrows" | "child";
type Person = { id: number; services: ServiceId[] };
type Slot = { value: string; label: string };

const services: Array<{ id: ServiceId; name: string; detail: string; price: number; duration: number; image: string; imageAlt: string }> = [
  { id: "haircut", name: "Herren Haarschnitt", detail: "Schnitt und Styling", price: 25, duration: 30, image: "/services/haircut.jpg", imageAlt: "Herrenhaarschnitt beim Barber" },
  { id: "beard", name: "Bart rasieren", detail: "Kontur und Rasur", price: 15, duration: 30, image: "/services/beard.jpg", imageAlt: "Bart wird professionell getrimmt" },
  { id: "eyebrows", name: "Augenbrauen zupfen", detail: "Sauberes Finish", price: 10, duration: 15, image: "/services/eyebrows.jpg", imageAlt: "Augenbrauen werden im Salon gezupft" },
  { id: "child", name: "Kinder bis 13 Jahre", detail: "Ruhig und kindgerecht", price: 20, duration: 30, image: "/services/child.png", imageAlt: "Kind beim Haarschnitt im Barbershop" },
];

const today = () => {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Zurich", year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  return `${get("year")}-${get("month")}-${get("day")}`;
};

function Logo({ compact = false, dark = false }: { compact?: boolean; dark?: boolean }) {
  return (
    <span className={`logo ${compact ? "logoCompact" : ""} ${dark ? "logoDark" : ""}`}>
      <img src="/orpund-logo-reference.png" alt="" />
      <span><strong>ONE PLACE</strong><small>COIFFEUR</small></span>
    </span>
  );
}

export default function SalonSite() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("book") !== "1") return;
    setBookingOpen(true);
    window.history.replaceState(null, "", window.location.pathname);
  }, []);

  return (
    <main>
      <header className="siteHeader">
        <a href="#start" aria-label="One Place Coiffeur Startseite"><Logo /></a>
        <nav className={menuOpen ? "nav open" : "nav"} aria-label="Hauptnavigation">
          <a href="#leistungen" onClick={() => setMenuOpen(false)}>Leistungen</a>
          <a href="/cuts" onClick={() => setMenuOpen(false)}>Cuts</a>
          <a href="/standort" onClick={() => setMenuOpen(false)}>Standort</a>
          <a href="/kontakt" onClick={() => setMenuOpen(false)}>Kontakt</a>
        </nav>
        <button className="goldButton headerBooking" onClick={() => setBookingOpen(true)}>Termin buchen</button>
        <button className="menuButton" aria-label="Navigation öffnen" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <section className="hero" id="start">
        <div className="heroCopy">
          <p className="kicker">COIFFEUR UND BARBER IN ORPUND</p>
          <h1>Dein Schnitt.<br /><em>Dein Stil.</em></h1>
          <p className="lead">Präzise Haarschnitte, Bartpflege und ein unkomplizierter Besuch. Mit oder ohne Voranmeldung.</p>
          <div className="heroButtons">
            <button className="goldButton" onClick={() => setBookingOpen(true)}>Termin buchen</button>
            <a className="outlineButton" href="tel:+41323551222"><Phone size={18} /> 032 355 12 22</a>
          </div>
          <div className="heroMeta">
            <span><MapPin size={18} /> Kirchweg 2, 2552 Orpund</span>
            <span><Clock3 size={18} /> Mo bis Fr 09:00 bis 19:00</span>
          </div>
        </div>
        <div className="heroImage realPhoto interiorPhoto">
          <img src="/stock/barber-interior.jpg" alt="Stilvoller Innenraum eines Barbershops" />
        </div>
      </section>

      <section className="priceSection" id="leistungen">
        <div className="sectionIntro lightIntro">
          <p className="kicker">KLARE PREISE</p>
          <h2>Einfach auswählen.<br /><em>Direkt buchen.</em></h2>
          <p>Alle Preise stammen direkt vom Schaufenster des Salons.</p>
        </div>
        <div className="priceGrid">
          {services.map((service, index) => (
            <article className="priceCard" key={service.id}>
              <div className="serviceVisual"><img src={service.image} alt={service.imageAlt} /></div>
              <div className="serviceText"><div className="serviceIcon">{index === 0 ? <Scissors /> : index === 1 ? <Sparkles /> : index === 2 ? <UserRound /> : <UsersRound />}</div><div><h3>{service.name}</h3><p>{service.detail}</p></div></div>
              <strong>CHF {service.price}.–</strong>
              <button aria-label={`${service.name} buchen`} onClick={() => setBookingOpen(true)}><Plus /></button>
            </article>
          ))}
        </div>
      </section>

      <section className="salonSection" id="salon">
        <div className="salonPhoto realPhoto interiorPhoto"><img src="/stock/barber-cut.jpg" alt="Coiffeur beim Haarschnitt" /></div>
        <div className="salonCopy">
          <p className="kicker">DEIN COIFFEUR IN ORPUND</p>
          <h2>Persönlich.<br /><em>Präzise. Direkt.</em></h2>
          <p>Bei One Place Coiffeur bekommst du einen sauberen Schnitt, klare Konturen und einen freundlichen Service ohne unnötigen Aufwand.</p>
          <div className="salonPoints">
            <span><Check /> Termine online reservieren</span>
            <span><Check /> Auch ohne Voranmeldung willkommen</span>
            <span><Check /> Erwachsene und Kinder</span>
          </div>
        </div>
      </section>

      <section className="hoursSection" id="zeiten">
        <div>
          <p className="kicker">ÖFFNUNGSZEITEN</p>
          <h2>Wann wir<br /><em>für dich da sind.</em></h2>
          <p className="hoursNote">Termine werden nur innerhalb dieser Zeiten angeboten. Bereits belegte Zeitfenster verschwinden automatisch.</p>
        </div>
        <div className="hoursCard">
          <div><span>Montag</span><strong>09:00 bis 19:00</strong></div>
          <div><span>Dienstag</span><strong>09:00 bis 19:00</strong></div>
          <div><span>Mittwoch</span><strong>09:00 bis 19:00</strong></div>
          <div><span>Donnerstag</span><strong>09:00 bis 19:00</strong></div>
          <div><span>Freitag</span><strong>09:00 bis 19:00</strong></div>
          <div><span>Samstag</span><strong>09:00 bis 17:00</strong></div>
          <div className="closed"><span>Sonntag</span><strong>Geschlossen</strong></div>
        </div>
      </section>

      <section className="contactSection" id="kontakt">
        <div className="storePhoto realPhoto storefrontPhoto"><img src="/stock/barber-interior.jpg" alt="Arbeitsplatz in einem modernen Barbershop" /></div>
        <div className="contactCard">
          <Logo dark />
          <h2>Vorbeikommen<br />oder reservieren.</h2>
          <a href="https://www.google.com/maps/dir/?api=1&destination=Kirchweg%202%2C%202552%20Orpund" target="_blank" rel="noreferrer"><MapPin /> <span>Kirchweg 2<br />2552 Orpund</span></a>
        </div>
      </section>

      <footer className="siteFooter">
        <div className="footerBrand"><Logo compact /><p>Haarschnitt · Bart · Augenbrauen · Kinder</p><p>Präzise Schnitte und persönliche Beratung in Orpund.</p></div>
        <div className="footerColumn"><h3>Navigation</h3><a href="/">Startseite</a><a href="#leistungen">Leistungen</a><a href="/cuts">Cuts</a><a href="/standort">Standort</a><a href="/kontakt">Kontakt</a></div>
        <div className="footerColumn"><h3>Kontakt</h3><a href="https://www.google.com/maps/search/?api=1&query=One+Place+Coiffeur%2C+Kirchweg+2%2C+2552+Orpund" target="_blank" rel="noreferrer">Kirchweg 2, 2552 Orpund</a><a href="tel:+41323551222">032 355 12 22</a><a href="/impressum">Impressum</a></div>
        <div className="footerColumn"><h3>Öffnungszeiten</h3><span>Mo bis Fr&nbsp;&nbsp;09:00 bis 19:00</span><span>Samstag&nbsp;&nbsp;&nbsp;&nbsp;09:00 bis 17:00</span><span>Sonntag&nbsp;&nbsp;&nbsp;&nbsp;Geschlossen</span></div>
        <div className="footerBottom"><span>© 2026 One Place Coiffeur. Alle Rechte vorbehalten.</span><span>Bilder: Unsplash</span></div>
      </footer>

      {bookingOpen && <BookingPanel onClose={() => setBookingOpen(false)} />}
    </main>
  );
}

function BookingPanel({ onClose }: { onClose: () => void }) {
  const [people, setPeople] = useState<Person[]>([{ id: 1, services: [] }]);
  const [date, setDate] = useState("");
  const [slots, setSlots] = useState<Slot[]>([]);
  const [time, setTime] = useState("");
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [confirmation, setConfirmation] = useState("");

  const totals = useMemo(() => {
    let price = 0;
    let duration = 0;
    people.filter((person) => person.services.length > 0).forEach((person) => person.services.forEach((id) => {
      const service = services.find((item) => item.id === id);
      if (service) { price += service.price; duration += service.duration; }
    }));
    return { price, duration: Math.ceil(duration / 15) * 15 };
  }, [people]);
  const selectedPeople = people.filter((person) => person.services.length > 0);

  useEffect(() => {
    const scrollY = window.scrollY;
    const body = document.body;
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.width = "100%";
    body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      body.style.position = "";
      body.style.top = "";
      body.style.width = "";
      body.style.overflow = "";
      window.scrollTo(0, scrollY);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [onClose]);

  useEffect(() => {
    setTime("");
    if (!date || totals.duration <= 0) { setSlots([]); return; }
    let active = true;
    setLoadingSlots(true);
    setError("");
    fetch(`/api/availability?date=${encodeURIComponent(date)}&duration=${totals.duration}`)
      .then(async (response) => {
        const data = await response.json() as { error?: string; slots?: Slot[] };
        if (!response.ok) throw new Error(data.error || "Zeiten konnten nicht geladen werden.");
        if (active) setSlots(data.slots ?? []);
      })
      .catch((reason) => active && setError(reason.message))
      .finally(() => active && setLoadingSlots(false));
    return () => { active = false; };
  }, [date, totals.duration]);

  const toggleService = (personId: number, serviceId: ServiceId) => {
    setPeople((current) => current.map((person) => person.id === personId ? {
      ...person,
      services: person.services.includes(serviceId) ? person.services.filter((id) => id !== serviceId) : [...person.services, serviceId],
    } : person));
  };

  const addPerson = () => {
    if (people.length >= 8) return;
    setPeople((current) => [...current, { id: Math.max(...current.map((person) => person.id)) + 1, services: [] }]);
  };

  const removePerson = (id: number) => {
    if (people.length === 1) return;
    setPeople((current) => current.filter((person) => person.id !== id));
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!selectedPeople.length || !date || !time || !name.trim() || !phone.trim()) {
      setError("Bitte Leistungen, Datum, Zeit, Name und Telefon ausfüllen.");
      return;
    }
    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const validName = /^[A-Za-zÀ-ÖØ-öø-ÿ' .-]+$/.test(cleanName);
    const phoneDigits = cleanPhone.replace(/\D/g, "");
    const validPhone = /^[+0-9()\s./-]+$/.test(cleanPhone) && phoneDigits.length >= 9 && phoneDigits.length <= 15;
    if (!validName) {
      setError("Bitte im Namen nur Buchstaben eingeben.");
      return;
    }
    if (!validPhone) {
      setError("Bitte eine gültige Telefonnummer mit mindestens 9 Ziffern eingeben.");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      const response = await fetch("/api/bookings", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ people: selectedPeople, date, time, name: cleanName, phone: cleanPhone, note }),
      });
      const data = await response.json() as { error?: string; confirmationCode?: string };
      if (!response.ok) throw new Error(data.error || "Der Termin konnte nicht gebucht werden.");
      setConfirmation(data.confirmationCode ?? "ORPUND");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Der Termin konnte nicht gebucht werden.");
    } finally { setSubmitting(false); }
  };

  return (
    <div className="bookingOverlay" role="dialog" aria-modal="true" aria-labelledby="bookingTitle" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div className="bookingShell">
        <div className="bookingHeader">
          <div><p className="kicker">ONLINE BUCHEN</p><h2 id="bookingTitle">Termin reservieren</h2></div>
          <button className="closeButton" onClick={onClose} aria-label="Buchung schliessen"><X /></button>
        </div>

        {confirmation ? (
          <div className="bookingSuccess">
            <span><Check /></span><h3>Termin ist reserviert</h3>
            <p>Bestätigung: <strong>{confirmation}</strong></p>
            <p>Wir haben deinen Termin gespeichert. Bei Änderungen erreichst du uns unter 032 355 12 22.</p>
            <button className="goldButton" onClick={onClose}>Fertig</button>
          </div>
        ) : (
          <form onSubmit={submit}>
            <section className="bookingStep">
              <div className="stepTitle"><span>1</span><div><h3>Personen und Leistungen</h3><p>Pro Person können mehrere Leistungen gewählt werden.</p></div></div>
              <div className="peopleList">
                {people.map((person, index) => (
                  <article className="personCard" key={person.id}>
                    <div className="personHead"><strong>Person {index + 1}</strong>{people.length > 1 && <button type="button" onClick={() => removePerson(person.id)} aria-label={`Person ${index + 1} entfernen`}><Minus /></button>}</div>
                    <div className="serviceChoices">
                      {services.map((service) => {
                        const selected = person.services.includes(service.id);
                        return (
                          <button type="button" className={selected ? "serviceChoice selected" : "serviceChoice"} key={service.id} onClick={() => toggleService(person.id, service.id)}>
                            <span>{selected ? <Check /> : null}</span><div><strong>{service.name}</strong><small>CHF {service.price}.–</small></div>
                          </button>
                        );
                      })}
                    </div>
                  </article>
                ))}
              </div>
              <button type="button" className="addPerson" onClick={addPerson} disabled={people.length >= 8}><Plus /> Person hinzufügen</button>
            </section>

            <section className="bookingStep">
              <div className="stepTitle"><span>2</span><div><h3>Datum und freie Zeit</h3><p>Belegte Zeiten werden automatisch ausgeblendet.</p></div></div>
              <div className="dateField"><label htmlFor="bookingDate"><CalendarDays /> Datum</label><input id="bookingDate" type="date" min={today()} value={date} onChange={(event) => setDate(event.target.value)} /></div>
              {date && totals.duration === 0 && <p className="inlineHint">Bitte zuerst mindestens eine Leistung wählen.</p>}
              {loadingSlots && <p className="inlineHint">Freie Zeiten werden geladen ...</p>}
              {!loadingSlots && date && totals.duration > 0 && slots.length === 0 && <p className="inlineHint">An diesem Tag ist kein passendes Zeitfenster mehr frei.</p>}
              <div className="timeSlots">{slots.map((slot) => <button type="button" className={time === slot.value ? "selected" : ""} key={slot.value} onClick={() => setTime(slot.value)}>{slot.label}</button>)}</div>
            </section>

            <section className="bookingStep">
              <div className="stepTitle"><span>3</span><div><h3>Kontaktdaten</h3><p>Für Rückfragen oder Änderungen.</p></div></div>
              <div className="contactFields">
                <label>Name<input required value={name} onChange={(event) => setName(event.target.value)} placeholder="Vorname und Nachname" autoComplete="name" pattern="[A-Za-zÀ-ÖØ-öø-ÿ' .-]+" title="Bitte nur Buchstaben eingeben" /></label>
                <label>Telefon<input required value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="079 000 00 00" autoComplete="tel" inputMode="tel" pattern="[+0-9() ./-]{7,30}" title="Bitte eine gültige Telefonnummer eingeben" /></label>
                <label className="fullField">Bemerkung, optional<textarea value={note} onChange={(event) => setNote(event.target.value)} placeholder="Zum Beispiel: drei Kinder und ein Erwachsener" rows={3} /></label>
              </div>
            </section>

            {error && <p className="bookingError" role="alert">{error}</p>}
            <div className="bookingSummary">
              <div><span>{selectedPeople.length || 0} {selectedPeople.length === 1 ? "Person" : "Personen"} · ca. {totals.duration || 0} Min.</span><strong>CHF {totals.price}.–</strong></div>
              <button className="goldButton" type="submit" disabled={submitting}>{submitting ? "Wird reserviert ..." : "Termin verbindlich reservieren"}</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
